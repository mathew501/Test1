import { 
  int, 
  mysqlEnum, 
  mysqlTable, 
  text, 
  timestamp, 
  varchar,
  decimal,
  json,
  boolean,
  index
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * SEO Audits - stores website audit results and history
 */
export const seoAudits = mysqlTable("seo_audits", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  auditDate: timestamp("auditDate").defaultNow().notNull(),
  websiteUrl: varchar("websiteUrl", { length: 255 }).notNull(),
  overallScore: int("overallScore").notNull(), // 0-100
  pagesAnalyzed: int("pagesAnalyzed").notNull(),
  issuesFound: int("issuesFound").notNull(),
  auditData: json("auditData").notNull(), // Detailed audit results
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("seo_audits_userId_idx").on(table.userId),
  auditDateIdx: index("seo_audits_auditDate_idx").on(table.auditDate),
}));

export type SeoAudit = typeof seoAudits.$inferSelect;
export type InsertSeoAudit = typeof seoAudits.$inferInsert;

/**
 * Audit Issues - individual on-page SEO issues found during audits
 */
export const auditIssues = mysqlTable("audit_issues", {
  id: int("id").autoincrement().primaryKey(),
  auditId: int("auditId").notNull(),
  userId: int("userId").notNull(),
  pageUrl: varchar("pageUrl", { length: 255 }).notNull(),
  issueType: varchar("issueType", { length: 100 }).notNull(), // e.g., "missing_meta_description", "short_title"
  severity: mysqlEnum("severity", ["critical", "high", "medium", "low"]).notNull(),
  description: text("description").notNull(),
  recommendation: text("recommendation").notNull(),
  currentValue: text("currentValue"),
  suggestedValue: text("suggestedValue"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  auditIdIdx: index("audit_issues_auditId_idx").on(table.auditId),
  userIdIdx: index("audit_issues_userId_idx").on(table.userId),
}));

export type AuditIssue = typeof auditIssues.$inferSelect;
export type InsertAuditIssue = typeof auditIssues.$inferInsert;

/**
 * Keywords - tracks target keywords and their performance
 */
export const keywords = mysqlTable("keywords", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  keyword: varchar("keyword", { length: 255 }).notNull(),
  searchVolume: int("searchVolume"),
  difficulty: int("difficulty"), // 0-100 keyword difficulty score
  intent: mysqlEnum("intent", ["commercial", "informational", "navigational", "local"]).default("local"),
  serviceArea: varchar("serviceArea", { length: 100 }), // e.g., "Penticton", "Summerland"
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("keywords_userId_idx").on(table.userId),
  keywordIdx: index("keywords_keyword_idx").on(table.keyword),
}));

export type Keyword = typeof keywords.$inferSelect;
export type InsertKeyword = typeof keywords.$inferInsert;

/**
 * Keyword Rankings - historical ranking data for keywords
 */
export const keywordRankings = mysqlTable("keyword_rankings", {
  id: int("id").autoincrement().primaryKey(),
  keywordId: int("keywordId").notNull(),
  userId: int("userId").notNull(),
  rankingPosition: int("rankingPosition"), // 1-100 or null if not ranking
  trackingDate: timestamp("trackingDate").defaultNow().notNull(),
  url: varchar("url", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  keywordIdIdx: index("keyword_rankings_keywordId_idx").on(table.keywordId),
  userIdIdx: index("keyword_rankings_userId_idx").on(table.userId),
  trackingDateIdx: index("keyword_rankings_trackingDate_idx").on(table.trackingDate),
}));

export type KeywordRanking = typeof keywordRankings.$inferSelect;
export type InsertKeywordRanking = typeof keywordRankings.$inferInsert;

/**
 * SEO Tasks - tracks on-site and off-site SEO work
 */
export const seoTasks = mysqlTable("seo_tasks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  taskType: mysqlEnum("taskType", [
    "on_page_optimization",
    "citation_building",
    "backlink_outreach",
    "gbp_optimization",
    "directory_submission",
    "social_media",
    "content_creation",
    "technical_seo",
    "other"
  ]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  status: mysqlEnum("status", ["pending", "in_progress", "completed", "blocked"]).default("pending").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  dueDate: timestamp("dueDate"),
  completedDate: timestamp("completedDate"),
  assignedTo: varchar("assignedTo", { length: 255 }),
  relatedAuditIssueId: int("relatedAuditIssueId"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("seo_tasks_userId_idx").on(table.userId),
  statusIdx: index("seo_tasks_status_idx").on(table.status),
  dueDateIdx: index("seo_tasks_dueDate_idx").on(table.dueDate),
}));

export type SeoTask = typeof seoTasks.$inferSelect;
export type InsertSeoTask = typeof seoTasks.$inferInsert;

/**
 * AI Suggestions - stores AI-generated SEO improvement suggestions
 */
export const aiSuggestions = mysqlTable("ai_suggestions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  auditId: int("auditId"),
  suggestionType: varchar("suggestionType", { length: 100 }).notNull(), // e.g., "title_optimization", "content_gap"
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  actionableSteps: json("actionableSteps").notNull(), // Array of steps
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  confidence: int("confidence").notNull(), // 0-100 confidence score
  estimatedImpact: varchar("estimatedImpact", { length: 100 }), // e.g., "+5-10% organic traffic"
  implementationDifficulty: mysqlEnum("implementationDifficulty", ["easy", "medium", "hard"]).default("medium"),
  status: mysqlEnum("status", ["pending", "implemented", "dismissed"]).default("pending").notNull(),
  relatedTaskId: int("relatedTaskId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("ai_suggestions_userId_idx").on(table.userId),
  auditIdIdx: index("ai_suggestions_auditId_idx").on(table.auditId),
}));

export type AiSuggestion = typeof aiSuggestions.$inferSelect;
export type InsertAiSuggestion = typeof aiSuggestions.$inferInsert;

/**
 * Competitors - tracks local plumbing competitors
 */
export const competitors = mysqlTable("competitors", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  businessName: varchar("businessName", { length: 255 }).notNull(),
  website: varchar("website", { length: 255 }),
  googleBusinessUrl: varchar("googleBusinessUrl", { length: 255 }),
  serviceArea: varchar("serviceArea", { length: 100 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("competitors_userId_idx").on(table.userId),
}));

export type Competitor = typeof competitors.$inferSelect;
export type InsertCompetitor = typeof competitors.$inferInsert;

/**
 * Competitor Rankings - tracks competitor keyword rankings
 */
export const competitorRankings = mysqlTable("competitor_rankings", {
  id: int("id").autoincrement().primaryKey(),
  competitorId: int("competitorId").notNull(),
  userId: int("userId").notNull(),
  keyword: varchar("keyword", { length: 255 }).notNull(),
  rankingPosition: int("rankingPosition"),
  trackingDate: timestamp("trackingDate").defaultNow().notNull(),
  url: varchar("url", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  competitorIdIdx: index("competitor_rankings_competitorId_idx").on(table.competitorId),
  userIdIdx: index("competitor_rankings_userId_idx").on(table.userId),
}));

export type CompetitorRanking = typeof competitorRankings.$inferSelect;
export type InsertCompetitorRanking = typeof competitorRankings.$inferInsert;

/**
 * Local SEO Analysis - tracks local SEO metrics and improvements
 */
export const localSeoAnalysis = mysqlTable("local_seo_analysis", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  analysisDate: timestamp("analysisDate").defaultNow().notNull(),
  gbpCompleteness: int("gbpCompleteness"), // 0-100
  citationCount: int("citationCount"),
  napConsistency: int("napConsistency"), // 0-100
  reviewCount: int("reviewCount"),
  averageRating: decimal("averageRating", { precision: 3, scale: 2 }),
  localKeywordRankings: int("localKeywordRankings"), // Count of local keywords ranking in top 10
  analysisData: json("analysisData").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("local_seo_analysis_userId_idx").on(table.userId),
  analysisDateIdx: index("local_seo_analysis_analysisDate_idx").on(table.analysisDate),
}));

export type LocalSeoAnalysis = typeof localSeoAnalysis.$inferSelect;
export type InsertLocalSeoAnalysis = typeof localSeoAnalysis.$inferInsert;

/**
 * Reports - stores generated SEO reports
 */
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  reportType: mysqlEnum("reportType", ["weekly", "monthly", "custom", "audit"]).notNull(),
  reportDate: timestamp("reportDate").defaultNow().notNull(),
  periodStart: timestamp("periodStart"),
  periodEnd: timestamp("periodEnd"),
  metrics: json("metrics").notNull(), // Key metrics snapshot
  keyFindings: json("keyFindings").notNull(), // Array of important findings
  recommendations: json("recommendations").notNull(), // Array of recommendations
  reportContent: text("reportContent"), // Full report HTML/markdown
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("reports_userId_idx").on(table.userId),
  reportDateIdx: index("reports_reportDate_idx").on(table.reportDate),
}));

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;

/**
 * Metrics History - tracks key SEO metrics over time for ROI reporting
 */
export const metricsHistory = mysqlTable("metrics_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  recordDate: timestamp("recordDate").defaultNow().notNull(),
  organicTraffic: int("organicTraffic"),
  topKeywordRankings: int("topKeywordRankings"), // Keywords ranking in top 3
  topTenRankings: int("topTenRankings"), // Keywords ranking in top 10
  topTwentyRankings: int("topTwentyRankings"), // Keywords ranking in top 20
  localKeywordRankings: int("localKeywordRankings"),
  citationCount: int("citationCount"),
  backlinks: int("backlinks"),
  gbpReviews: int("gbpReviews"),
  gbpRating: decimal("gbpRating", { precision: 3, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("metrics_history_userId_idx").on(table.userId),
  recordDateIdx: index("metrics_history_recordDate_idx").on(table.recordDate),
}));

export type MetricsHistory = typeof metricsHistory.$inferSelect;
export type InsertMetricsHistory = typeof metricsHistory.$inferInsert;

/**
 * Scheduled Reports - configuration for automated report generation
 */
export const scheduledReports = mysqlTable("scheduled_reports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  reportType: mysqlEnum("reportType", ["weekly", "monthly"]).notNull(),
  frequency: mysqlEnum("frequency", ["weekly", "biweekly", "monthly"]).notNull(),
  dayOfWeek: int("dayOfWeek"), // 0-6 for weekly (0=Sunday)
  dayOfMonth: int("dayOfMonth"), // 1-31 for monthly
  hour: int("hour").default(9), // Hour to send (0-23)
  enabled: boolean("enabled").default(true).notNull(),
  lastRunDate: timestamp("lastRunDate"),
  nextRunDate: timestamp("nextRunDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("scheduled_reports_userId_idx").on(table.userId),
}));

export type ScheduledReport = typeof scheduledReports.$inferSelect;
export type InsertScheduledReport = typeof scheduledReports.$inferInsert;
