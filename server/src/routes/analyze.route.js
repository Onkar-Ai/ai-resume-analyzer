import express from 'express';
import { handleAnalyze } from '../controllers/analyze.controller.js';
import { uploadMiddleware } from '../middleware/upload.middleware.js';
import { analyzeLimiter } from '../config/rateLimit.js';

const router = express.Router();

// POST /api/analyze - Accepts multipart file upload ('resume') + 'jobDescription' body field
router.post('/analyze', analyzeLimiter, uploadMiddleware, handleAnalyze);

export default router;
