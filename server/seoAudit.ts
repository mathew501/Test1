import * as cheerio from 'cheerio';

interface AuditIssue {
  pageUrl: string;
  issueType: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  recommendation: string;
  currentValue?: string;
  suggestedValue?: string;
}

interface AuditResult {
  websiteUrl: string;
  overallScore: number;
  pagesAnalyzed: number;
  issuesFound: number;
  issues: AuditIssue[];
  pageDetails: any[];
}

/**
 * Fetches and analyzes a single page for SEO issues
 */
async function analyzePage(url: string): Promise<{ issues: AuditIssue[]; details: any }> {
  const issues: AuditIssue[] = [];
  const details: any = {
    url,
    title: '',
    metaDescription: '',
    h1Tags: [],
    headingStructure: [],
    images: [],
    internalLinks: [],
    externalLinks: [],
    wordCount: 0,
    pageLoadTime: 0,
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      issues.push({
        pageUrl: url,
        issueType: 'page_not_accessible',
        severity: 'critical',
        description: `Page returned HTTP ${response.status}`,
        recommendation: 'Fix the page accessibility issue. Check server logs and ensure the page is properly published.',
      });
      return { issues, details };
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Analyze Title Tag
    const title = $('title').text();
    details.title = title;
    if (!title) {
      issues.push({
        pageUrl: url,
        issueType: 'missing_title',
        severity: 'critical',
        description: 'Page is missing a title tag',
        recommendation: 'Add a descriptive title tag (50-60 characters) that includes your target keyword',
        currentValue: 'None',
        suggestedValue: 'Example: "Professional Plumbing Services in Penticton | Pinegrove Plumbing"',
      });
    } else if (title.length < 30) {
      issues.push({
        pageUrl: url,
        issueType: 'short_title',
        severity: 'high',
        description: `Title tag is too short (${title.length} characters)`,
        recommendation: 'Expand the title to 50-60 characters to include more relevant keywords',
        currentValue: title,
        suggestedValue: `${title} - Penticton Plumber`,
      });
    } else if (title.length > 60) {
      issues.push({
        pageUrl: url,
        issueType: 'long_title',
        severity: 'medium',
        description: `Title tag is too long (${title.length} characters)`,
        recommendation: 'Shorten the title to 50-60 characters to ensure it displays fully in search results',
        currentValue: title,
      });
    }

    // Analyze Meta Description
    const metaDescription = $('meta[name="description"]').attr('content');
    details.metaDescription = metaDescription || '';
    if (!metaDescription) {
      issues.push({
        pageUrl: url,
        issueType: 'missing_meta_description',
        severity: 'high',
        description: 'Page is missing a meta description',
        recommendation: 'Add a compelling meta description (150-160 characters) that includes your target keyword and a call-to-action',
        currentValue: 'None',
        suggestedValue: 'Example: "Emergency plumbing services in Penticton & South Okanagan. Same-day service, certified plumbers, upfront pricing. Call 778-400-7463"',
      });
    } else if (metaDescription.length < 120) {
      issues.push({
        pageUrl: url,
        issueType: 'short_meta_description',
        severity: 'medium',
        description: `Meta description is too short (${metaDescription.length} characters)`,
        recommendation: 'Expand the meta description to 150-160 characters to maximize visibility in search results',
        currentValue: metaDescription,
      });
    } else if (metaDescription.length > 160) {
      issues.push({
        pageUrl: url,
        issueType: 'long_meta_description',
        severity: 'low',
        description: `Meta description is too long (${metaDescription.length} characters)`,
        recommendation: 'Shorten the meta description to 150-160 characters to ensure it displays fully',
        currentValue: metaDescription,
      });
    }

    // Analyze H1 Tags
    const h1Tags = $('h1').map((_: number, el: any) => $(el).text()).get();
    details.h1Tags = h1Tags;
    if (h1Tags.length === 0) {
      issues.push({
        pageUrl: url,
        issueType: 'missing_h1',
        severity: 'high',
        description: 'Page is missing an H1 tag',
        recommendation: 'Add exactly one H1 tag that clearly describes the page content and includes your primary keyword',
        currentValue: 'None',
        suggestedValue: 'Example: "Professional Plumbing Services in Penticton"',
      });
    } else if (h1Tags.length > 1) {
      issues.push({
        pageUrl: url,
        issueType: 'multiple_h1',
        severity: 'medium',
        description: `Page has ${h1Tags.length} H1 tags (should have only one)`,
        recommendation: 'Use only one H1 tag per page. Convert additional H1s to H2 or H3 tags',
        currentValue: h1Tags.join(', '),
      });
    }

    // Analyze Heading Structure
    const headings: any[] = [];
    $('h1, h2, h3, h4, h5, h6').each((_: number, el: any) => {
      const tag = el.name;
      const text = $(el).text();
      headings.push({ tag, text });
    });
    details.headingStructure = headings;

    // Analyze Images
    const images: any[] = [];
    $('img').each((_: number, el: any) => {
      const src = $(el).attr('src');
      const alt = $(el).attr('alt');
      images.push({ src, alt, hasAlt: !!alt });
      
      if (!alt) {
        issues.push({
          pageUrl: url,
          issueType: 'missing_image_alt',
          severity: 'medium',
          description: `Image missing alt text: ${src}`,
          recommendation: 'Add descriptive alt text to all images for accessibility and SEO',
          currentValue: 'No alt text',
          suggestedValue: 'Example: "Professional plumber fixing a burst pipe in Penticton home"',
        });
      }
    });
    details.images = images;

    // Analyze Internal and External Links
    const internalLinks: string[] = [];
    const externalLinks: string[] = [];
    $('a[href]').each((_: number, el: any) => {
      const href = $(el).attr('href');
      if (href) {
        if (href.startsWith('/') || href.startsWith(url)) {
          internalLinks.push(href);
        } else if (href.startsWith('http')) {
          externalLinks.push(href);
        }
      }
    });
    details.internalLinks = internalLinks;
    details.externalLinks = externalLinks;

    // Analyze Word Count
    const bodyText = $('body').text();
    const wordCount = bodyText.trim().split(/\s+/).length;
    details.wordCount = wordCount;
    
    if (wordCount < 300) {
      issues.push({
        pageUrl: url,
        issueType: 'low_word_count',
        severity: 'medium',
        description: `Page has only ${wordCount} words (recommended: 300+)`,
        recommendation: 'Add more high-quality, keyword-relevant content to improve SEO ranking potential',
        currentValue: `${wordCount} words`,
        suggestedValue: '300-500 words minimum for service pages',
      });
    }

    // Check for mobile viewport meta tag
    const viewport = $('meta[name="viewport"]').attr('content');
    if (!viewport) {
      issues.push({
        pageUrl: url,
        issueType: 'missing_viewport',
        severity: 'high',
        description: 'Page is missing viewport meta tag',
        recommendation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to ensure mobile responsiveness',
        currentValue: 'None',
        suggestedValue: 'width=device-width, initial-scale=1',
      });
    }

    // Check for canonical tag
    const canonical = $('link[rel="canonical"]').attr('href');
    if (!canonical) {
      issues.push({
        pageUrl: url,
        issueType: 'missing_canonical',
        severity: 'medium',
        description: 'Page is missing a canonical tag',
        recommendation: 'Add a canonical tag to prevent duplicate content issues',
        currentValue: 'None',
        suggestedValue: `<link rel="canonical" href="${url}">`,
      });
    }

  } catch (error) {
    console.error(`Error analyzing page ${url}:`, error);
    issues.push({
      pageUrl: url,
      issueType: 'analysis_error',
      severity: 'high',
      description: `Error analyzing page: ${error instanceof Error ? error.message : 'Unknown error'}`,
      recommendation: 'Check the page URL and ensure it is accessible',
    });
  }

  return { issues, details };
}

/**
 * Performs a comprehensive SEO audit on a website
 */
export async function performSeoAudit(websiteUrl: string): Promise<AuditResult> {
  console.log(`Starting SEO audit for ${websiteUrl}`);
  
  const allIssues: AuditIssue[] = [];
  const pageDetails: any[] = [];
  
  // Normalize URL
  let baseUrl = websiteUrl;
  if (!baseUrl.startsWith('http')) {
    baseUrl = `https://${baseUrl}`;
  }
  if (baseUrl.endsWith('/')) {
    baseUrl = baseUrl.slice(0, -1);
  }

  // URLs to analyze (homepage and key pages)
  const urlsToAnalyze = [
    baseUrl,
    `${baseUrl}/`,
  ];

  // Analyze each page
  for (const url of urlsToAnalyze) {
    try {
      const { issues, details } = await analyzePage(url);
      allIssues.push(...issues);
      pageDetails.push(details);
    } catch (error) {
      console.error(`Failed to analyze ${url}:`, error);
    }
  }

  // Calculate overall score
  const severityScores = {
    critical: -20,
    high: -10,
    medium: -5,
    low: -2,
  };

  let score = 100;
  for (const issue of allIssues) {
    score += severityScores[issue.severity];
  }
  score = Math.max(0, Math.min(100, score));

  const result: AuditResult = {
    websiteUrl: baseUrl,
    overallScore: Math.round(score),
    pagesAnalyzed: urlsToAnalyze.length,
    issuesFound: allIssues.length,
    issues: allIssues,
    pageDetails,
  };

  console.log(`Audit complete: ${allIssues.length} issues found, score: ${result.overallScore}`);
  return result;
}

/**
 * Generates a summary of audit issues by severity
 */
export function summarizeAuditIssues(issues: AuditIssue[]) {
  const summary = {
    critical: issues.filter(i => i.severity === 'critical').length,
    high: issues.filter(i => i.severity === 'high').length,
    medium: issues.filter(i => i.severity === 'medium').length,
    low: issues.filter(i => i.severity === 'low').length,
  };
  return summary;
}
