CREATE TABLE `ai_suggestions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`auditId` int,
	`suggestionType` varchar(100) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`actionableSteps` json NOT NULL,
	`priority` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`confidence` int NOT NULL,
	`estimatedImpact` varchar(100),
	`implementationDifficulty` enum('easy','medium','hard') DEFAULT 'medium',
	`status` enum('pending','implemented','dismissed') NOT NULL DEFAULT 'pending',
	`relatedTaskId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ai_suggestions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `audit_issues` (
	`id` int AUTO_INCREMENT NOT NULL,
	`auditId` int NOT NULL,
	`userId` int NOT NULL,
	`pageUrl` varchar(255) NOT NULL,
	`issueType` varchar(100) NOT NULL,
	`severity` enum('critical','high','medium','low') NOT NULL,
	`description` text NOT NULL,
	`recommendation` text NOT NULL,
	`currentValue` text,
	`suggestedValue` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_issues_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `competitor_rankings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`competitorId` int NOT NULL,
	`userId` int NOT NULL,
	`keyword` varchar(255) NOT NULL,
	`rankingPosition` int,
	`trackingDate` timestamp NOT NULL DEFAULT (now()),
	`url` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `competitor_rankings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `competitors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`businessName` varchar(255) NOT NULL,
	`website` varchar(255),
	`googleBusinessUrl` varchar(255),
	`serviceArea` varchar(100),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `competitors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `keyword_rankings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`keywordId` int NOT NULL,
	`userId` int NOT NULL,
	`rankingPosition` int,
	`trackingDate` timestamp NOT NULL DEFAULT (now()),
	`url` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `keyword_rankings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `keywords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`keyword` varchar(255) NOT NULL,
	`searchVolume` int,
	`difficulty` int,
	`intent` enum('commercial','informational','navigational','local') DEFAULT 'local',
	`serviceArea` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `keywords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `local_seo_analysis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`analysisDate` timestamp NOT NULL DEFAULT (now()),
	`gbpCompleteness` int,
	`citationCount` int,
	`napConsistency` int,
	`reviewCount` int,
	`averageRating` decimal(3,2),
	`localKeywordRankings` int,
	`analysisData` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `local_seo_analysis_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `metrics_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`recordDate` timestamp NOT NULL DEFAULT (now()),
	`organicTraffic` int,
	`topKeywordRankings` int,
	`topTenRankings` int,
	`topTwentyRankings` int,
	`localKeywordRankings` int,
	`citationCount` int,
	`backlinks` int,
	`gbpReviews` int,
	`gbpRating` decimal(3,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `metrics_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`reportType` enum('weekly','monthly','custom','audit') NOT NULL,
	`reportDate` timestamp NOT NULL DEFAULT (now()),
	`periodStart` timestamp,
	`periodEnd` timestamp,
	`metrics` json NOT NULL,
	`keyFindings` json NOT NULL,
	`recommendations` json NOT NULL,
	`reportContent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `scheduled_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`reportType` enum('weekly','monthly') NOT NULL,
	`frequency` enum('weekly','biweekly','monthly') NOT NULL,
	`dayOfWeek` int,
	`dayOfMonth` int,
	`hour` int DEFAULT 9,
	`enabled` boolean NOT NULL DEFAULT true,
	`lastRunDate` timestamp,
	`nextRunDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `scheduled_reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `seo_audits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`auditDate` timestamp NOT NULL DEFAULT (now()),
	`websiteUrl` varchar(255) NOT NULL,
	`overallScore` int NOT NULL,
	`pagesAnalyzed` int NOT NULL,
	`issuesFound` int NOT NULL,
	`auditData` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `seo_audits_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `seo_tasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`taskType` enum('on_page_optimization','citation_building','backlink_outreach','gbp_optimization','directory_submission','social_media','content_creation','technical_seo','other') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`status` enum('pending','in_progress','completed','blocked') NOT NULL DEFAULT 'pending',
	`priority` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`dueDate` timestamp,
	`completedDate` timestamp,
	`assignedTo` varchar(255),
	`relatedAuditIssueId` int,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `seo_tasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `ai_suggestions_userId_idx` ON `ai_suggestions` (`userId`);--> statement-breakpoint
CREATE INDEX `ai_suggestions_auditId_idx` ON `ai_suggestions` (`auditId`);--> statement-breakpoint
CREATE INDEX `audit_issues_auditId_idx` ON `audit_issues` (`auditId`);--> statement-breakpoint
CREATE INDEX `audit_issues_userId_idx` ON `audit_issues` (`userId`);--> statement-breakpoint
CREATE INDEX `competitor_rankings_competitorId_idx` ON `competitor_rankings` (`competitorId`);--> statement-breakpoint
CREATE INDEX `competitor_rankings_userId_idx` ON `competitor_rankings` (`userId`);--> statement-breakpoint
CREATE INDEX `competitors_userId_idx` ON `competitors` (`userId`);--> statement-breakpoint
CREATE INDEX `keyword_rankings_keywordId_idx` ON `keyword_rankings` (`keywordId`);--> statement-breakpoint
CREATE INDEX `keyword_rankings_userId_idx` ON `keyword_rankings` (`userId`);--> statement-breakpoint
CREATE INDEX `keyword_rankings_trackingDate_idx` ON `keyword_rankings` (`trackingDate`);--> statement-breakpoint
CREATE INDEX `keywords_userId_idx` ON `keywords` (`userId`);--> statement-breakpoint
CREATE INDEX `keywords_keyword_idx` ON `keywords` (`keyword`);--> statement-breakpoint
CREATE INDEX `local_seo_analysis_userId_idx` ON `local_seo_analysis` (`userId`);--> statement-breakpoint
CREATE INDEX `local_seo_analysis_analysisDate_idx` ON `local_seo_analysis` (`analysisDate`);--> statement-breakpoint
CREATE INDEX `metrics_history_userId_idx` ON `metrics_history` (`userId`);--> statement-breakpoint
CREATE INDEX `metrics_history_recordDate_idx` ON `metrics_history` (`recordDate`);--> statement-breakpoint
CREATE INDEX `reports_userId_idx` ON `reports` (`userId`);--> statement-breakpoint
CREATE INDEX `reports_reportDate_idx` ON `reports` (`reportDate`);--> statement-breakpoint
CREATE INDEX `scheduled_reports_userId_idx` ON `scheduled_reports` (`userId`);--> statement-breakpoint
CREATE INDEX `seo_audits_userId_idx` ON `seo_audits` (`userId`);--> statement-breakpoint
CREATE INDEX `seo_audits_auditDate_idx` ON `seo_audits` (`auditDate`);--> statement-breakpoint
CREATE INDEX `seo_tasks_userId_idx` ON `seo_tasks` (`userId`);--> statement-breakpoint
CREATE INDEX `seo_tasks_status_idx` ON `seo_tasks` (`status`);--> statement-breakpoint
CREATE INDEX `seo_tasks_dueDate_idx` ON `seo_tasks` (`dueDate`);