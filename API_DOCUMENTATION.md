# Pinegrove SEO Tool - API Documentation

## Overview

The Pinegrove SEO Tool provides a comprehensive RESTful API that allows external AI agents and models to interact with the SEO management system. This enables automation of SEO audits, keyword tracking, task management, and reporting.

## Authentication

All API requests require an API key to be included in the request headers:

```bash
curl -H "X-API-Key: your-api-key-here" https://your-domain.com/api/v1/audits
```

Alternatively, pass the API key as a query parameter:

```bash
https://your-domain.com/api/v1/audits?api_key=your-api-key-here
```

## Base URL

```
https://your-domain.com/api
```

## Endpoints

### Health Check

**GET** `/v1/health`

Check if the API is operational.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-03-28T00:00:00.000Z",
  "version": "1.0.0"
}
```

---

### SEO Audits

#### Run a New Audit

**POST** `/v1/audits`

Run a comprehensive SEO audit on a website.

**Request Body:**
```json
{
  "websiteUrl": "https://pinegroveplumbing.ca",
  "crawlDepth": 1,
  "includeCompetitors": false
}
```

**Parameters:**
- `websiteUrl` (required): The URL to audit
- `crawlDepth` (optional): How deep to crawl (1-5, default: 1)
- `includeCompetitors` (optional): Include competitor analysis (default: false)

**Response:**
```json
{
  "success": true,
  "audit": {
    "websiteUrl": "https://pinegroveplumbing.ca",
    "pagesAnalyzed": 5,
    "overallScore": 72,
    "issues": [
      {
        "pageUrl": "https://pinegroveplumbing.ca",
        "issueType": "missing_meta_description",
        "severity": "high",
        "description": "Missing meta description",
        "recommendation": "Add a compelling meta description (150-160 characters)",
        "currentValue": null,
        "suggestedValue": "Professional plumbing services in Penticton, Summerland & Okanagan Falls. Emergency repairs available 24/7."
      }
    ]
  }
}
```

#### Retrieve Audit Details

**GET** `/v1/audits/:auditId`

Get detailed information about a specific audit.

**Response:**
```json
{
  "success": true,
  "audit": {
    "id": 1,
    "websiteUrl": "https://pinegroveplumbing.ca",
    "pagesAnalyzed": 5,
    "overallScore": 72,
    "issuesFound": 8,
    "auditData": { ... }
  }
}
```

---

### Keywords

#### Add a Keyword

**POST** `/v1/keywords`

Add a new keyword to track.

**Request Body:**
```json
{
  "keyword": "emergency plumber penticton",
  "serviceArea": "Penticton",
  "searchVolume": 150,
  "difficulty": 45,
  "intent": "local"
}
```

**Parameters:**
- `keyword` (required): The keyword phrase
- `serviceArea` (required): Service area (Penticton, Summerland, Naramata, Okanagan Falls, Kaleden)
- `searchVolume` (optional): Estimated monthly search volume
- `difficulty` (optional): Keyword difficulty score (0-100)
- `intent` (optional): Search intent - "local", "commercial", "informational", "navigational"

**Response:**
```json
{
  "success": true,
  "message": "Keyword added successfully"
}
```

#### List Keywords

**GET** `/v1/keywords`

Retrieve all tracked keywords.

**Response:**
```json
{
  "success": true,
  "count": 12,
  "keywords": [
    {
      "id": 1,
      "keyword": "emergency plumber penticton",
      "serviceArea": "Penticton",
      "searchVolume": 150,
      "difficulty": 45,
      "intent": "local",
      "currentRank": 8,
      "createdAt": "2026-03-28T00:00:00.000Z"
    }
  ]
}
```

---

### Tasks

#### Create a Task

**POST** `/v1/tasks`

Create a new SEO task.

**Request Body:**
```json
{
  "title": "Add schema markup to service pages",
  "description": "Implement LocalBusiness schema on all service pages",
  "taskType": "technical_seo",
  "priority": "high",
  "dueDate": "2026-04-15T00:00:00.000Z",
  "status": "pending"
}
```

**Parameters:**
- `title` (required): Task title
- `description` (optional): Detailed description
- `taskType` (required): Type of task - "on_page_optimization", "citation_building", "backlink_outreach", "gbp_optimization", "directory_submission", "social_media", "content_creation", "technical_seo"
- `priority` (optional): "low", "medium", "high", "critical" (default: "medium")
- `dueDate` (optional): ISO 8601 datetime string
- `status` (optional): "pending", "in_progress", "completed" (default: "pending")

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully"
}
```

#### List Tasks

**GET** `/v1/tasks`

Retrieve all tasks with optional filtering.

**Query Parameters:**
- `status` (optional): Filter by status - "pending", "in_progress", "completed"

**Response:**
```json
{
  "success": true,
  "count": 5,
  "tasks": [
    {
      "id": 1,
      "title": "Add schema markup to service pages",
      "description": "Implement LocalBusiness schema on all service pages",
      "taskType": "technical_seo",
      "priority": "high",
      "status": "in_progress",
      "dueDate": "2026-04-15T00:00:00.000Z",
      "createdAt": "2026-03-28T00:00:00.000Z"
    }
  ]
}
```

#### Update Task

**PUT** `/v1/tasks/:taskId`

Update a task's status or details.

**Request Body:**
```json
{
  "status": "completed",
  "title": "Updated title (optional)",
  "priority": "medium"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task updated successfully"
}
```

---

### AI Suggestions

#### Generate Suggestions

**POST** `/v1/suggestions`

Generate AI-powered SEO improvement suggestions based on an audit.

**Request Body:**
```json
{
  "auditId": 1,
  "confidenceThreshold": 0.7
}
```

**Parameters:**
- `auditId` (required): The audit ID to analyze
- `confidenceThreshold` (optional): Only return suggestions with confidence >= this value (0-1, default: 0.7)

**Response:**
```json
{
  "success": true,
  "auditId": 1,
  "suggestions": [
    {
      "issue": "Missing meta description",
      "recommendation": "Add a compelling meta description (150-160 characters)",
      "priority": "high",
      "confidence": 0.95,
      "estimatedImpact": "Improved click-through rate from search results"
    },
    {
      "issue": "Low word count",
      "recommendation": "Expand content to at least 300 words",
      "priority": "medium",
      "confidence": 0.85,
      "estimatedImpact": "Better ranking for target keywords"
    }
  ]
}
```

---

### Metrics & Reports

#### Get Metrics

**GET** `/v1/metrics`

Retrieve SEO metrics and performance data.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "reports": [
    {
      "id": 1,
      "analysisDate": "2026-03-28T00:00:00.000Z",
      "gbpCompleteness": 85,
      "citationCount": 42,
      "napConsistency": 95,
      "reviewCount": 156,
      "averageRating": "4.8"
    }
  ]
}
```

---

## Error Handling

All errors follow a consistent format:

```json
{
  "error": "Description of the error"
}
```

**Common HTTP Status Codes:**
- `200`: Success
- `400`: Bad request (invalid parameters)
- `401`: Unauthorized (missing or invalid API key)
- `404`: Not found
- `500`: Server error

---

## Integration Examples

### Python with Claude (via Anthropic API)

```python
import anthropic
import requests

client = anthropic.Anthropic()
API_KEY = "your-api-key"
BASE_URL = "https://your-domain.com/api"

# Run an audit via the API
audit_response = requests.post(
    f"{BASE_URL}/v1/audits",
    headers={"X-API-Key": API_KEY},
    json={"websiteUrl": "https://pinegroveplumbing.ca"}
)
audit_data = audit_response.json()

# Use Claude to analyze the results
message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": f"Analyze this SEO audit and provide top 3 recommendations: {audit_data}"
        }
    ]
)

print(message.content[0].text)
```

### JavaScript with GPT-4

```javascript
const axios = require('axios');

const API_KEY = 'your-api-key';
const BASE_URL = 'https://your-domain.com/api';

async function runAuditAndAnalyze() {
  // Run audit
  const auditResponse = await axios.post(
    `${BASE_URL}/v1/audits`,
    { websiteUrl: 'https://pinegroveplumbing.ca' },
    { headers: { 'X-API-Key': API_KEY } }
  );

  // Create task from audit findings
  const issues = auditResponse.data.audit.issues;
  for (const issue of issues) {
    if (issue.severity === 'critical') {
      await axios.post(
        `${BASE_URL}/v1/tasks`,
        {
          title: `Fix: ${issue.issueType}`,
          description: issue.recommendation,
          taskType: 'on_page_optimization',
          priority: 'critical'
        },
        { headers: { 'X-API-Key': API_KEY } }
      );
    }
  }

  // Generate suggestions
  const suggestionsResponse = await axios.post(
    `${BASE_URL}/v1/suggestions`,
    { auditId: 1, confidenceThreshold: 0.8 },
    { headers: { 'X-API-Key': API_KEY } }
  );

  console.log('Suggestions:', suggestionsResponse.data.suggestions);
}

runAuditAndAnalyze();
```

### Bash/cURL

```bash
# Run an audit
curl -X POST https://your-domain.com/api/v1/audits \
  -H "X-API-Key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "websiteUrl": "https://pinegroveplumbing.ca",
    "crawlDepth": 2
  }'

# Add a keyword
curl -X POST https://your-domain.com/api/v1/keywords \
  -H "X-API-Key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "keyword": "plumber near me",
    "serviceArea": "Penticton",
    "searchVolume": 200,
    "intent": "local"
  }'

# List tasks
curl -X GET "https://your-domain.com/api/v1/tasks?status=pending" \
  -H "X-API-Key: your-api-key"
```

---

## Rate Limiting

API requests are rate-limited to prevent abuse:
- **Free tier**: 100 requests/hour
- **Pro tier**: 1000 requests/hour
- **Enterprise**: Unlimited

Rate limit information is included in response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1648454400
```

---

## Webhooks (Coming Soon)

Receive real-time notifications when:
- Audits complete
- Tasks are updated
- Keywords rank changes detected
- New suggestions are generated

---

## Support

For API support, contact: support@pinegroveplumbing.ca

For documentation updates, visit: https://docs.pinegroveplumbing.ca/api
