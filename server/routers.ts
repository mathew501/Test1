import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { 
  createSeoAudit,
  getSeoAudits,
  getLatestSeoAudit,
  createAuditIssues,
  getAuditIssues,
  createKeyword,
  getKeywords,
  getKeywordsByServiceArea,
  createKeywordRanking,
  getLatestKeywordRankings,
  getKeywordRankingHistory,
  createSeoTask,
  getSeoTasks,
  updateSeoTaskStatus,
  createAiSuggestion,
  getAiSuggestions,
  createCompetitor,
  getCompetitors,
  createLocalSeoAnalysis,
  getLatestLocalSeoAnalysis,
  createMetricsHistory,
  getMetricsHistory,
  createReport,
  getReports,
  getScheduledReports,
  createScheduledReport,
} from "./db";
import { performSeoAudit, summarizeAuditIssues } from "./seoAudit";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // SEO Audit routes
  audit: router({
    runAudit: protectedProcedure
      .input(z.object({ websiteUrl: z.string() }))
      .mutation(async ({ input, ctx }) => {
        try {
          const auditResult = await performSeoAudit(input.websiteUrl);
          
          // Save audit to database
          const auditInsert = await createSeoAudit(ctx.user.id, auditResult);

          // Get the inserted audit ID (assuming the insert returns it)
          const audits = await getSeoAudits(ctx.user.id, 1);
          const auditId = audits[0]?.id;

          if (auditId && auditResult.issues.length > 0) {
            await createAuditIssues(ctx.user.id, auditId, auditResult.issues);
          }

          return {
            success: true,
            auditId,
            ...auditResult,
          };
        } catch (error) {
          console.error("Audit error:", error);
          throw new Error(`Failed to run audit: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }),

    getAudits: protectedProcedure.query(async ({ ctx }) => {
      return await getSeoAudits(ctx.user.id);
    }),

    getLatestAudit: protectedProcedure.query(async ({ ctx }) => {
      return await getLatestSeoAudit(ctx.user.id);
    }),

    getAuditDetails: protectedProcedure
      .input(z.object({ auditId: z.number() }))
      .query(async ({ input }) => {
        const issues = await getAuditIssues(input.auditId);
        return { issues };
      }),
  }),

  // Keyword routes
  keywords: router({
    create: protectedProcedure
      .input(z.object({
        keyword: z.string(),
        searchVolume: z.number().optional(),
        difficulty: z.number().optional(),
        intent: z.enum(['commercial', 'informational', 'navigational', 'local']).optional(),
        serviceArea: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createKeyword(ctx.user.id, input);
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return await getKeywords(ctx.user.id);
    }),

    listByArea: protectedProcedure
      .input(z.object({ serviceArea: z.string() }))
      .query(async ({ input, ctx }) => {
        return await getKeywordsByServiceArea(ctx.user.id, input.serviceArea);
      }),

    trackRanking: protectedProcedure
      .input(z.object({
        keywordId: z.number(),
        rankingPosition: z.number().optional(),
        url: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createKeywordRanking(ctx.user.id, input.keywordId, input);
      }),

    getLatestRanking: protectedProcedure
      .input(z.object({ keywordId: z.number() }))
      .query(async ({ input, ctx }) => {
        const rankings = await getLatestKeywordRankings(ctx.user.id, input.keywordId);
        return rankings && rankings.length > 0 ? rankings[0] : null;
      }),

    getRankingHistory: protectedProcedure
      .input(z.object({ keywordId: z.number(), days: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        return await getKeywordRankingHistory(ctx.user.id, input.keywordId, input.days || 30);
      }),
  }),

  // Task routes
  tasks: router({
    create: protectedProcedure
      .input(z.object({
        taskType: z.enum(['on_page_optimization', 'citation_building', 'backlink_outreach', 'gbp_optimization', 'directory_submission', 'social_media', 'content_creation', 'technical_seo', 'other']),
        title: z.string(),
        description: z.string().optional(),
        priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
        dueDate: z.date().optional(),
        relatedAuditIssueId: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createSeoTask(ctx.user.id, input);
      }),

    list: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ input, ctx }) => {
        return await getSeoTasks(ctx.user.id, input.status);
      }),

    updateStatus: protectedProcedure
      .input(z.object({ taskId: z.number(), status: z.string() }))
      .mutation(async ({ input }) => {
        return await updateSeoTaskStatus(input.taskId, input.status);
      }),
  }),

  // AI Suggestions routes
  suggestions: router({
    generateSuggestions: protectedProcedure
      .input(z.object({ auditId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        try {
          // Get audit issues
          const issues = await getAuditIssues(input.auditId);
          
          if (issues.length === 0) {
            return { suggestions: [] };
          }

          // Use LLM to generate suggestions
          const issuesSummary = issues
            .slice(0, 10)
            .map(i => `${i.issueType}: ${i.description}`)
            .join('\n');

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "You are an expert SEO consultant for a residential plumbing business in Penticton, BC. Generate specific, actionable SEO improvement suggestions based on audit issues. Return a JSON array of suggestions.",
              },
              {
                role: "user",
                content: `Based on these SEO audit issues for a plumbing website, generate 3-5 prioritized suggestions:\n\n${issuesSummary}\n\nReturn a JSON array with objects containing: title, description, actionableSteps (array), priority (low/medium/high/critical), confidence (0-100), estimatedImpact, implementationDifficulty (easy/medium/hard)`,
              },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "seo_suggestions",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    suggestions: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          title: { type: "string" },
                          description: { type: "string" },
                          actionableSteps: {
                            type: "array",
                            items: { type: "string" },
                          },
                          priority: { type: "string", enum: ["low", "medium", "high", "critical"] },
                          confidence: { type: "number" },
                          estimatedImpact: { type: "string" },
                          implementationDifficulty: { type: "string", enum: ["easy", "medium", "hard"] },
                        },
                        required: ["title", "description", "actionableSteps", "priority", "confidence"],
                      },
                    },
                  },
                  required: ["suggestions"],
                },
              },
            },
          });

          const content = response.choices[0]?.message.content;
          if (!content) return { suggestions: [] };

          const parsed = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content));
          
          // Save suggestions to database
          const savedSuggestions = [];
          for (const suggestion of parsed.suggestions) {
            const result = await createAiSuggestion(ctx.user.id, {
              auditId: input.auditId,
              suggestionType: 'ai_generated',
              ...suggestion,
            });
            savedSuggestions.push(result);
          }

          return { suggestions: parsed.suggestions };
        } catch (error) {
          console.error("Error generating suggestions:", error);
          throw new Error(`Failed to generate suggestions: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }),

    list: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ input, ctx }) => {
        return await getAiSuggestions(ctx.user.id, input.status);
      }),
  }),

  // Competitor routes
  competitors: router({
    create: protectedProcedure
      .input(z.object({
        businessName: z.string(),
        website: z.string().optional(),
        googleBusinessUrl: z.string().optional(),
        serviceArea: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createCompetitor(ctx.user.id, input);
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return await getCompetitors(ctx.user.id);
    }),
  }),

  // Local SEO Analysis routes
  localSeo: router({
    analyze: protectedProcedure
      .input(z.object({
        gbpCompleteness: z.number().optional(),
        citationCount: z.number().optional(),
        napConsistency: z.number().optional(),
        reviewCount: z.number().optional(),
        averageRating: z.number().optional(),
        localKeywordRankings: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createLocalSeoAnalysis(ctx.user.id, input);
      }),

    getLatest: protectedProcedure.query(async ({ ctx }) => {
      return await getLatestLocalSeoAnalysis(ctx.user.id);
    }),
  }),

  // Metrics routes
  metrics: router({
    record: protectedProcedure
      .input(z.object({
        organicTraffic: z.number().optional(),
        topKeywordRankings: z.number().optional(),
        topTenRankings: z.number().optional(),
        topTwentyRankings: z.number().optional(),
        localKeywordRankings: z.number().optional(),
        citationCount: z.number().optional(),
        backlinks: z.number().optional(),
        gbpReviews: z.number().optional(),
        gbpRating: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createMetricsHistory(ctx.user.id, input);
      }),

    getHistory: protectedProcedure
      .input(z.object({ days: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        return await getMetricsHistory(ctx.user.id, input.days || 90);
      }),
  }),

  // Reports routes
  reports: router({
    create: protectedProcedure
      .input(z.object({
        reportType: z.enum(['weekly', 'monthly', 'custom', 'audit']),
        periodStart: z.date().optional(),
        periodEnd: z.date().optional(),
        metrics: z.record(z.string(), z.any()).optional(),
        keyFindings: z.array(z.string()).optional(),
        recommendations: z.array(z.string()).optional(),
        reportContent: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createReport(ctx.user.id, {
          reportType: input.reportType,
          periodStart: input.periodStart,
          periodEnd: input.periodEnd,
          metrics: input.metrics || {},
          keyFindings: input.keyFindings || [],
          recommendations: input.recommendations || [],
          reportContent: input.reportContent,
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return await getReports(ctx.user.id);
    }),
  }),

  // Scheduled Reports routes
  scheduledReports: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getScheduledReports(ctx.user.id);
    }),

    create: protectedProcedure
      .input(z.object({
        reportType: z.enum(['weekly', 'monthly']),
        frequency: z.enum(['weekly', 'biweekly', 'monthly']),
        dayOfWeek: z.number().optional(),
        dayOfMonth: z.number().optional(),
        hour: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createScheduledReport(ctx.user.id, input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
