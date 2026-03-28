import { Router, Request, Response } from "express";
import { z } from "zod";
import { performSeoAudit } from "./seoAudit";
import { getDb } from "./db";
import { eq } from "drizzle-orm";
import {
  seoAudits,
  keywords,
  seoTasks,
  competitors,
  localSeoAnalysis,
  aiSuggestions,
} from "../drizzle/schema";

const router = Router();

// Middleware for API key authentication
const apiKeyAuth = (req: Request, res: Response, next: Function) => {
  const apiKey = req.headers["x-api-key"] || req.query.api_key;

  if (!apiKey) {
    return res.status(401).json({ error: "Missing API key" });
  }

  // TODO: Validate API key against database
  // For now, accept any non-empty key
  if (typeof apiKey !== "string" || apiKey.length === 0) {
    return res.status(401).json({ error: "Invalid API key" });
  }

  next();
};

// Apply API key auth to all routes
router.use(apiKeyAuth);

/**
 * POST /api/v1/audits
 * Run a new SEO audit on a website
 */
router.post("/v1/audits", async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      websiteUrl: z.string().url(),
      crawlDepth: z.number().int().min(1).max(5).optional().default(1),
      includeCompetitors: z.boolean().optional().default(false),
    });

    const data = schema.parse(req.body);

    // Run the audit
    const auditResult = await performSeoAudit(data.websiteUrl);

    // Store in database
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    const insertedAudit = await db
      .insert(seoAudits)
      .values({
        userId: 1, // Default to user 1 for API calls
        websiteUrl: data.websiteUrl,
        pagesAnalyzed: auditResult.pagesAnalyzed,
        overallScore: auditResult.overallScore,
        issuesFound: auditResult.issues.length,
        auditData: JSON.stringify(auditResult),
      });

    res.json({
      success: true,
      audit: auditResult,
    });
  } catch (error: any) {
    res.status(400).json({
      error: error.message || "Failed to run audit",
    });
  }
});

/**
 * GET /api/v1/audits/:auditId
 * Retrieve audit details
 */
router.get("/v1/audits/:auditId", async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    const audit = await db
      .select()
      .from(seoAudits)
      .where(eq(seoAudits.id, parseInt(req.params.auditId)))
      .limit(1);

    if (!audit.length) {
      return res.status(404).json({ error: "Audit not found" });
    }

    res.json({
      success: true,
      audit: {
        ...audit[0],
        auditData: typeof audit[0].auditData === 'string' ? JSON.parse(audit[0].auditData) : audit[0].auditData,
      },
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to retrieve audit" });
  }
});

/**
 * POST /api/v1/keywords
 * Add a keyword to track
 */
router.post("/v1/keywords", async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      keyword: z.string().min(1),
      serviceArea: z.string().min(1),
      searchVolume: z.number().optional(),
      difficulty: z.number().min(0).max(100).optional(),
      intent: z.enum(["local", "commercial", "informational", "navigational"]).optional(),
    });

    const data = schema.parse(req.body);
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    await db
      .insert(keywords)
      .values({
        userId: 1, // Default to user 1 for API calls
        keyword: data.keyword,
        serviceArea: data.serviceArea,
        searchVolume: data.searchVolume,
        difficulty: data.difficulty,
        intent: data.intent,
      });

    res.json({
      success: true,
      message: "Keyword added successfully",
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to add keyword" });
  }
});

/**
 * GET /api/v1/keywords
 * List all tracked keywords
 */
router.get("/v1/keywords", async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    const allKeywords = await db.select().from(keywords);

    res.json({
      success: true,
      count: allKeywords.length,
      keywords: allKeywords,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to retrieve keywords" });
  }
});

/**
 * POST /api/v1/tasks
 * Create a new SEO task
 */
router.post("/v1/tasks", async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      taskType: z.enum([
        "on_page_optimization",
        "citation_building",
        "backlink_outreach",
        "gbp_optimization",
        "directory_submission",
        "social_media",
        "content_creation",
        "technical_seo",
      ]),
      priority: z.enum(["low", "medium", "high", "critical"]).optional(),
      dueDate: z.string().datetime().optional(),
      status: z.enum(["pending", "in_progress", "completed"]).optional().default("pending"),
    });

    const data = schema.parse(req.body);
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    await db
      .insert(seoTasks)
      .values({
        userId: 1, // Default to user 1 for API calls
        title: data.title,
        description: data.description,
        taskType: data.taskType as any,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        status: data.status as any,
      });

    res.json({
      success: true,
      message: "Task created successfully",
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to create task" });
  }
});

/**
 * GET /api/v1/tasks
 * List all tasks with optional filtering
 */
router.get("/v1/tasks", async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    let allTasks = await db.select().from(seoTasks);

    // Optional filtering by status
    if (req.query.status) {
      allTasks = allTasks.filter((t) => t.status === req.query.status as string);
    }

    res.json({
      success: true,
      count: allTasks.length,
      tasks: allTasks,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to retrieve tasks" });
  }
});

/**
 * PUT /api/v1/tasks/:taskId
 * Update task status
 */
router.put("/v1/tasks/:taskId", async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      status: z.enum(["pending", "in_progress", "completed"]).optional(),
      title: z.string().optional(),
      description: z.string().optional(),
      priority: z.enum(["low", "medium", "high", "critical"]).optional(),
    });

    const data = schema.parse(req.body);
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    const updateData: Record<string, any> = {};
    if (data.status) updateData.status = data.status;
    if (data.title) updateData.title = data.title;
    if (data.description) updateData.description = data.description;
    if (data.priority) updateData.priority = data.priority;

    await db
      .update(seoTasks)
      .set(updateData)
      .where(eq(seoTasks.id, parseInt(req.params.taskId)));

    res.json({
      success: true,
      message: "Task updated successfully",
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to update task" });
  }
});

/**
 * POST /api/v1/suggestions
 * Generate AI-powered SEO suggestions based on audit
 */
router.post("/v1/suggestions", async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      auditId: z.number().int(),
      confidenceThreshold: z.number().min(0).max(1).optional().default(0.7),
    });

    const data = schema.parse(req.body);
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    // Retrieve audit
    const audit = await db
      .select()
      .from(seoAudits)
      .where(eq(seoAudits.id, data.auditId))
      .limit(1);

    if (!audit.length) {
      return res.status(404).json({ error: "Audit not found" });
    }

    // TODO: Generate suggestions using LLM
    const suggestions = [
      {
        issue: "Missing meta description",
        recommendation: "Add a compelling meta description (150-160 characters)",
        priority: "high",
        confidence: 0.95,
        estimatedImpact: "Improved click-through rate from search results",
      },
      {
        issue: "Low word count",
        recommendation: "Expand content to at least 300 words",
        priority: "medium",
        confidence: 0.85,
        estimatedImpact: "Better ranking for target keywords",
      },
    ];

    res.json({
      success: true,
      auditId: data.auditId,
      suggestions: suggestions.filter((s) => s.confidence >= data.confidenceThreshold),
      message: "Suggestions generated successfully",
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to generate suggestions" });
  }
});

/**
 * GET /api/v1/metrics
 * Retrieve SEO metrics and performance data
 */
router.get("/v1/metrics", async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database connection failed" });
    }

    const allReports = await db.select().from(localSeoAnalysis);

    res.json({
      success: true,
      count: allReports.length,
      reports: allReports,
      message: "Metrics retrieved successfully",
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to retrieve metrics" });
  }
});

/**
 * GET /api/v1/health
 * Health check endpoint
 */
router.get("/v1/health", (req: Request, res: Response) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

export default router;
