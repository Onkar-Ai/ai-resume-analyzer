# 📄 AI Resume Analyzer & ATS Keyword Optimizer

An end-to-end full-stack AI Resume Analyzer application built with React (Vite), Tailwind CSS, Node.js/Express, and Anthropic's Claude LLM API. The application analyzes candidate resumes (PDF/DOCX) against target job descriptions, producing ATS match scores, missing/weak keyword gap breakdowns, and side-by-side rewritten resume bullet points.

---

## 🌟 Key Features

1. **Document File Extraction**: Supports memory-safe extraction from both **PDF** (`pdf-parse`) and **DOCX** (`mammoth`) documents.
2. **ATS Match Scoring**: Visual score ring indicator (0-100%) with qualitative recruiter reasoning.
3. **Keyword Gap Analysis**: Categorized missing (high priority) and weak/underrepresented (medium priority) ATS keywords.
4. **Side-by-Side Bullet Rewrites**: Compares original resume bullets with AI-re-engineered, impact-driven versions (with copy-to-clipboard).
5. **PII Security & In-Memory Storage**: File uploads are processed directly in RAM buffers (`multer.memoryStorage()`) and discarded immediately. No resume files are written to disk.
6. **Graceful Fallbacks & Mock Mode**: Operates seamlessly in realistic **Mock Mode** if `ANTHROPIC_API_KEY` is not provided.
7. **Rate Limiting & Cost Control**: Built-in IP rate limiting (10 requests / 15 mins) and hash-based result caching for identical input pairs.

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── client/                     # Vite + React Frontend
│   ├── src/
│   │   ├── components/        # UploadForm, ScoreCard, KeywordGaps, BulletSuggestions, LoadingSpinner, ErrorBoundary
│   │   ├── hooks/             # useResumeAnalysis.js
│   │   ├── services/          # api.js (Axios wrapper)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── server/                     # Node.js + Express Backend
    ├── src/
    │   ├── config/            # env.js, rateLimit.js
    │   ├── controllers/       # analyze.controller.js
    │   ├── middleware/        # upload.middleware.js, error.middleware.js
    │   ├── prompts/           # resumeAnalysis.prompt.js
    │   ├── routes/            # analyze.route.js
    │   ├── services/          # fileParser.service.js, llmOrchestrator.service.js, sanitizer.service.js
    │   ├── utils/             # jsonValidator.js
    │   └── index.js
    ├── tests/                 # Jest + Supertest unit and integration tests
    │   ├── fileParser.test.js
    │   └── analyze.test.js
    ├── package.json
    └── .env.example
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# Optional: Add Anthropic API Key for live Claude analysis
# If left empty, server runs in realistic Mock Mode
ANTHROPIC_API_KEY=your_anthropic_api_key_here

MAX_FILE_SIZE_MB=5
RATE_LIMIT_MAX=10
```

Start the backend development server:

```bash
npm run dev
# Server will run on http://localhost:5000
```

### 2. Frontend Setup (`client/`)

Open a new terminal window:

```bash
cd client
npm install
npm run dev
# Frontend will run on http://localhost:5173
```

Visit **http://localhost:5173** in your browser.

---

## 🧪 Running Automated Tests

To execute the Jest unit and API integration tests:

```bash
cd server
npm test
```

Tests cover:
- PDF/DOCX file parsing & empty buffer validation
- Unsupported MIME type rejection & text extraction limits
- Express route integration (`POST /api/analyze` and `GET /api/health`) using Supertest

---

## 📡 API Endpoint Reference

### `POST /api/analyze`

Accepts multipart form data containing a resume document and job description text.

**Headers**:
- `Content-Type: multipart/form-data`

**Body**:
- `resume` *(file)*: `.pdf` or `.docx` document (max 5MB).
- `jobDescription` *(string)*: Target job description text (minimum 30 characters).

**Sample Response (`200 OK`)**:

```json
{
  "success": true,
  "data": {
    "score": 85,
    "scoreReasoning": "Strong match in core full-stack stack, but missing key cloud deployment tools.",
    "missingKeywords": ["Kubernetes", "GraphQL", "CI/CD"],
    "weakKeywords": ["Docker", "Agile"],
    "bulletImprovements": [
      {
        "original": "Worked on backend APIs with Node.js.",
        "improved": "Engineered high-throughput REST APIs using Node.js and Express, reducing latency by 25%.",
        "reason": "Quantified impact and incorporated action verbs matching job requirements."
      }
    ]
  }
}
```

---

## 🔐 Production Readiness & Security Checklist

- [x] **PII Protection**: Files are kept strictly in RAM (`multer.memoryStorage()`) and never written to disk.
- [x] **API Key Safety**: API keys are isolated in backend `.env` and never exposed to client bundles.
- [x] **Context & Cost Management**: Inputs are sanitized and length-capped (~15k characters) to prevent LLM context limit overruns.
- [x] **Resilience**: Low temperature setting (`0.2`) and Zod schema validation with 2x retry fallback on malformed JSON outputs.
- [x] **Rate Limiting**: Integrated `express-rate-limit` prevents API cost inflation and spam.
