import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  seoAudits,
  auditIssues,
  keywords,
  keywordRankings,
  seoTasks,
  aiSuggestions,
  competitors,
  competitorRankings,
  localSeoAnalysis,
  reports,
  metricsHistory,
  scheduledReports
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// SEO Audit helpers
export async function createSeoAudit(userId: number, auditData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(seoAudits).values({
    userId,
    websiteUrl: auditData.websiteUrl,
    overallScore: auditData.overallScore,
    pagesAnalyzed: auditData.pagesAnalyzed,
    issuesFound: auditData.issuesFound,
    auditData: JSON.stringify(auditData),
  });
  
  return result;
}

export async function getSeoAudits(userId: number, limit: number = 10) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(seoAudits)
    .where(eq(seoAudits.userId, userId))
    .orderBy(desc(seoAudits.auditDate))
    .limit(limit);
}

export async function getLatestSeoAudit(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select()
    .from(seoAudits)
    .where(eq(seoAudits.userId, userId))
    .orderBy(desc(seoAudits.auditDate))
    .limit(1);
  
  return result.length > 0 ? result[0] : null;
}

export async function createAuditIssues(userId: number, auditId: number, issues: any[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(auditIssues).values(
    issues.map(issue => ({
      auditId,
      userId,
      pageUrl: issue.pageUrl,
      issueType: issue.issueType,
      severity: issue.severity,
      description: issue.description,
      recommendation: issue.recommendation,
      currentValue: issue.currentValue,
      suggestedValue: issue.suggestedValue,
    }))
  );
}

export async function getAuditIssues(auditId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(auditIssues)
    .where(eq(auditIssues.auditId, auditId));
}

// Keyword helpers
export async function createKeyword(userId: number, keywordData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(keywords).values({
    userId,
    keyword: keywordData.keyword,
    searchVolume: keywordData.searchVolume,
    difficulty: keywordData.difficulty,
    intent: keywordData.intent || 'local',
    serviceArea: keywordData.serviceArea,
  });
}

export async function getKeywords(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(keywords)
    .where(eq(keywords.userId, userId));
}

export async function getKeywordsByServiceArea(userId: number, serviceArea: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(keywords)
    .where(and(
      eq(keywords.userId, userId),
      eq(keywords.serviceArea, serviceArea)
    ));
}

// Keyword ranking helpers
export async function createKeywordRanking(userId: number, keywordId: number, rankingData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(keywordRankings).values({
    userId,
    keywordId,
    rankingPosition: rankingData.rankingPosition,
    url: rankingData.url,
  });
}

export async function getLatestKeywordRankings(userId: number, keywordId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(keywordRankings)
    .where(and(
      eq(keywordRankings.userId, userId),
      eq(keywordRankings.keywordId, keywordId)
    ))
    .orderBy(desc(keywordRankings.trackingDate))
    .limit(1);
}

export async function getKeywordRankingHistory(userId: number, keywordId: number, days: number = 30) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  
  return await db.select()
    .from(keywordRankings)
    .where(and(
      eq(keywordRankings.userId, userId),
      eq(keywordRankings.keywordId, keywordId),
      gte(keywordRankings.trackingDate, startDate)
    ))
    .orderBy(desc(keywordRankings.trackingDate));
}

// Task helpers
export async function createSeoTask(userId: number, taskData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(seoTasks).values({
    userId,
    taskType: taskData.taskType,
    title: taskData.title,
    description: taskData.description,
    status: taskData.status || 'pending',
    priority: taskData.priority || 'medium',
    dueDate: taskData.dueDate,
    relatedAuditIssueId: taskData.relatedAuditIssueId,
  });
}

export async function getSeoTasks(userId: number, status?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  if (status) {
    return await db.select()
      .from(seoTasks)
      .where(and(
        eq(seoTasks.userId, userId),
        eq(seoTasks.status, status as any)
      ))
      .orderBy(desc(seoTasks.dueDate));
  }
  
  return await db.select()
    .from(seoTasks)
    .where(eq(seoTasks.userId, userId))
    .orderBy(desc(seoTasks.dueDate));
}

export async function updateSeoTaskStatus(taskId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: any = { status };
  if (status === 'completed') {
    updateData.completedDate = new Date();
  }
  
  return await db.update(seoTasks)
    .set(updateData)
    .where(eq(seoTasks.id, taskId));
}

// AI Suggestion helpers
export async function createAiSuggestion(userId: number, suggestionData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(aiSuggestions).values({
    userId,
    auditId: suggestionData.auditId,
    suggestionType: suggestionData.suggestionType,
    title: suggestionData.title,
    description: suggestionData.description,
    actionableSteps: JSON.stringify(suggestionData.actionableSteps),
    priority: suggestionData.priority || 'medium',
    confidence: suggestionData.confidence,
    estimatedImpact: suggestionData.estimatedImpact,
    implementationDifficulty: suggestionData.implementationDifficulty,
    status: 'pending',
  });
}

export async function getAiSuggestions(userId: number, status?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  if (status) {
    return await db.select()
      .from(aiSuggestions)
      .where(and(
        eq(aiSuggestions.userId, userId),
        eq(aiSuggestions.status, status as any)
      ))
      .orderBy(desc(aiSuggestions.priority));
  }
  
  return await db.select()
    .from(aiSuggestions)
    .where(eq(aiSuggestions.userId, userId))
    .orderBy(desc(aiSuggestions.priority));
}

// Competitor helpers
export async function createCompetitor(userId: number, competitorData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(competitors).values({
    userId,
    businessName: competitorData.businessName,
    website: competitorData.website,
    googleBusinessUrl: competitorData.googleBusinessUrl,
    serviceArea: competitorData.serviceArea,
    notes: competitorData.notes,
  });
}

export async function getCompetitors(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(competitors)
    .where(eq(competitors.userId, userId));
}

// Local SEO Analysis helpers
export async function createLocalSeoAnalysis(userId: number, analysisData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(localSeoAnalysis).values({
    userId,
    gbpCompleteness: analysisData.gbpCompleteness,
    citationCount: analysisData.citationCount,
    napConsistency: analysisData.napConsistency,
    reviewCount: analysisData.reviewCount,
    averageRating: analysisData.averageRating,
    localKeywordRankings: analysisData.localKeywordRankings,
    analysisData: JSON.stringify(analysisData),
  });
}

export async function getLatestLocalSeoAnalysis(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select()
    .from(localSeoAnalysis)
    .where(eq(localSeoAnalysis.userId, userId))
    .orderBy(desc(localSeoAnalysis.analysisDate))
    .limit(1);
  
  return result.length > 0 ? result[0] : null;
}

// Metrics History helpers
export async function createMetricsHistory(userId: number, metricsData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(metricsHistory).values({
    userId,
    organicTraffic: metricsData.organicTraffic,
    topKeywordRankings: metricsData.topKeywordRankings,
    topTenRankings: metricsData.topTenRankings,
    topTwentyRankings: metricsData.topTwentyRankings,
    localKeywordRankings: metricsData.localKeywordRankings,
    citationCount: metricsData.citationCount,
    backlinks: metricsData.backlinks,
    gbpReviews: metricsData.gbpReviews,
    gbpRating: metricsData.gbpRating,
  });
}

export async function getMetricsHistory(userId: number, days: number = 90) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  
  return await db.select()
    .from(metricsHistory)
    .where(and(
      eq(metricsHistory.userId, userId),
      gte(metricsHistory.recordDate, startDate)
    ))
    .orderBy(desc(metricsHistory.recordDate));
}

// Report helpers
export async function createReport(userId: number, reportData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(reports).values({
    userId,
    reportType: reportData.reportType,
    periodStart: reportData.periodStart,
    periodEnd: reportData.periodEnd,
    metrics: JSON.stringify(reportData.metrics),
    keyFindings: JSON.stringify(reportData.keyFindings),
    recommendations: JSON.stringify(reportData.recommendations),
    reportContent: reportData.reportContent,
  });
}

export async function getReports(userId: number, limit: number = 10) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(reports)
    .where(eq(reports.userId, userId))
    .orderBy(desc(reports.reportDate))
    .limit(limit);
}

// Scheduled Reports helpers
export async function getScheduledReports(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select()
    .from(scheduledReports)
    .where(eq(scheduledReports.userId, userId));
}

export async function createScheduledReport(userId: number, reportConfig: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(scheduledReports).values({
    userId,
    reportType: reportConfig.reportType,
    frequency: reportConfig.frequency,
    dayOfWeek: reportConfig.dayOfWeek,
    dayOfMonth: reportConfig.dayOfMonth,
    hour: reportConfig.hour || 9,
    enabled: true,
  });
}
