import { parseDocument } from '../services/fileParser.service.js';
import { sanitizeText } from '../services/sanitizer.service.js';
import { analyzeResumeWithLLM } from '../services/llmOrchestrator.service.js';

export async function handleAnalyze(req, res, next) {
  try {
    const file = req.file;
    const rawJobDescription = req.body?.jobDescription || req.body?.job_description || '';

    // 1. Input Validation
    if (!file) {
      return res.status(400).json({
        success: false,
        error: 'Resume file is required. Please upload a PDF or DOCX file.',
        code: 'MISSING_FILE'
      });
    }

    const cleanJD = sanitizeText(rawJobDescription, 10000);
    if (!cleanJD || cleanJD.length < 30) {
      return res.status(400).json({
        success: false,
        error: 'Job description is required and must be at least 30 characters long.',
        code: 'INVALID_JOB_DESCRIPTION'
      });
    }

    // 2. Parse uploaded file buffer (PDF or DOCX)
    const rawResumeText = await parseDocument(file.buffer, file.mimetype, file.originalname);
    const cleanResumeText = sanitizeText(rawResumeText, 15000);

    // 3. Orchestrate LLM Analysis
    const analysisResult = await analyzeResumeWithLLM(cleanResumeText, cleanJD);

    // 4. Return structured JSON analysis response
    return res.status(200).json({
      success: true,
      data: analysisResult
    });

  } catch (error) {
    next(error);
  }
}
