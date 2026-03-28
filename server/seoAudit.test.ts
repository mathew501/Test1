import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { performSeoAudit, summarizeAuditIssues } from "./seoAudit";

// Mock fetch for testing
const mockFetch = vi.fn();
global.fetch = mockFetch as any;

describe("SEO Audit Engine", () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  afterEach(() => {
    mockFetch.mockClear();
  });

  describe("summarizeAuditIssues", () => {
    it("should correctly count issues by severity", () => {
      const issues = [
        {
          pageUrl: "https://example.com",
          issueType: "missing_title",
          severity: "critical" as const,
          description: "Missing title",
          recommendation: "Add title",
        },
        {
          pageUrl: "https://example.com",
          issueType: "missing_meta",
          severity: "high" as const,
          description: "Missing meta",
          recommendation: "Add meta",
        },
        {
          pageUrl: "https://example.com",
          issueType: "short_title",
          severity: "medium" as const,
          description: "Short title",
          recommendation: "Expand title",
        },
        {
          pageUrl: "https://example.com",
          issueType: "low_word_count",
          severity: "low" as const,
          description: "Low word count",
          recommendation: "Add more content",
        },
      ];

      const summary = summarizeAuditIssues(issues);

      expect(summary.critical).toBe(1);
      expect(summary.high).toBe(1);
      expect(summary.medium).toBe(1);
      expect(summary.low).toBe(1);
    });

    it("should handle empty issues array", () => {
      const summary = summarizeAuditIssues([]);

      expect(summary.critical).toBe(0);
      expect(summary.high).toBe(0);
      expect(summary.medium).toBe(0);
      expect(summary.low).toBe(0);
    });

    it("should handle multiple issues of same severity", () => {
      const issues = [
        {
          pageUrl: "https://example.com",
          issueType: "issue1",
          severity: "high" as const,
          description: "Issue 1",
          recommendation: "Fix 1",
        },
        {
          pageUrl: "https://example.com",
          issueType: "issue2",
          severity: "high" as const,
          description: "Issue 2",
          recommendation: "Fix 2",
        },
        {
          pageUrl: "https://example.com",
          issueType: "issue3",
          severity: "high" as const,
          description: "Issue 3",
          recommendation: "Fix 3",
        },
      ];

      const summary = summarizeAuditIssues(issues);

      expect(summary.high).toBe(3);
      expect(summary.critical).toBe(0);
    });
  });

  describe("performSeoAudit", () => {
    it("should normalize URLs correctly", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <link rel="canonical" href="https://example.com">
          </head>
          <body>
            <h1>Main Heading</h1>
            <p>This is test content with enough words to pass the word count requirement for SEO purposes and analysis.</p>
            <img src="test.jpg" alt="Test image">
            <a href="/internal">Internal Link</a>
            <a href="https://external.com">External Link</a>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("example.com");

      expect(result.websiteUrl).toBe("https://example.com");
      expect(result.pagesAnalyzed).toBeGreaterThan(0);
    });

    it("should detect missing title tag", async () => {
      const mockHtml = `
        <html>
          <head>
            <meta name="description" content="Test">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>Test</h1>
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const missingTitleIssue = result.issues.find(i => i.issueType === "missing_title");
      expect(missingTitleIssue).toBeDefined();
      expect(missingTitleIssue?.severity).toBe("critical");
    });

    it("should detect short title tag", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Hi</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>Test</h1>
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const shortTitleIssue = result.issues.find(i => i.issueType === "short_title");
      expect(shortTitleIssue).toBeDefined();
      expect(shortTitleIssue?.severity).toBe("high");
    });

    it("should detect missing meta description", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page Title</title>
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>Test</h1>
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const missingMetaIssue = result.issues.find(i => i.issueType === "missing_meta_description");
      expect(missingMetaIssue).toBeDefined();
      expect(missingMetaIssue?.severity).toBe("high");
    });

    it("should detect missing H1 tag", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h2>Subheading</h2>
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const missingH1Issue = result.issues.find(i => i.issueType === "missing_h1");
      expect(missingH1Issue).toBeDefined();
      expect(missingH1Issue?.severity).toBe("high");
    });

    it("should detect multiple H1 tags", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>First Heading</h1>
            <h1>Second Heading</h1>
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const multipleH1Issue = result.issues.find(i => i.issueType === "multiple_h1");
      expect(multipleH1Issue).toBeDefined();
      expect(multipleH1Issue?.severity).toBe("medium");
    });

    it("should detect missing image alt text", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>Test</h1>
            <img src="test.jpg">
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const missingAltIssue = result.issues.find(i => i.issueType === "missing_image_alt");
      expect(missingAltIssue).toBeDefined();
      expect(missingAltIssue?.severity).toBe("medium");
    });

    it("should detect low word count", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
          </head>
          <body>
            <h1>Test</h1>
            <p>Short content.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      const lowWordCountIssue = result.issues.find(i => i.issueType === "low_word_count");
      expect(lowWordCountIssue).toBeDefined();
      expect(lowWordCountIssue?.severity).toBe("medium");
    });

    it("should calculate overall score based on issues", async () => {
      const mockHtml = `
        <html>
          <head>
            <title>Test Page</title>
            <meta name="description" content="Test description">
            <meta name="viewport" content="width=device-width">
            <link rel="canonical" href="https://example.com">
          </head>
          <body>
            <h1>Test</h1>
            <img src="test.jpg" alt="Test">
            <p>Content with sufficient words to pass minimum word count requirements for SEO analysis and testing purposes here.</p>
          </body>
        </html>
      `;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        text: async () => mockHtml,
      });

      const result = await performSeoAudit("https://example.com");

      expect(result.overallScore).toBeGreaterThanOrEqual(0);
      expect(result.overallScore).toBeLessThanOrEqual(100);
    });

    it("should handle network errors gracefully", async () => {
      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      const result = await performSeoAudit("https://example.com");

      expect(result.issues.length).toBeGreaterThan(0);
      const errorIssue = result.issues.find(i => i.issueType === "analysis_error");
      expect(errorIssue).toBeDefined();
    });

    it("should handle non-200 HTTP responses", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const result = await performSeoAudit("https://example.com/notfound");

      const accessibilityIssue = result.issues.find(i => i.issueType === "page_not_accessible");
      expect(accessibilityIssue).toBeDefined();
      expect(accessibilityIssue?.severity).toBe("critical");
    });
  });
});
