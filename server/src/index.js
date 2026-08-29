import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import analyzeRouter from './routes/analyze.route.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// Enable CORS for frontend client
app.use(cors({
  origin: [config.corsOrigin, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    env: config.nodeEnv
  });
});

// API Routes
app.use('/api', analyzeRouter);

// Centralized Error Handling Middleware
app.use(errorHandler);

// Handle unknown routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `Cannot ${req.method} ${req.originalUrl}`,
    code: 'NOT_FOUND'
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(config.port, () => {
    console.log(`=======================================================`);
    console.log(`🚀 AI Resume Analyzer API running on port ${config.port}`);
    console.log(`📍 Environment: ${config.nodeEnv}`);
    console.log(`🔑 Anthropic API Key Status: ${config.anthropicApiKey ? 'Configured' : 'Missing (Using Realistic Fallback Mock)'}`);
    console.log(`=======================================================`);
  });
}

export default app;
