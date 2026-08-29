import Anthropic from '@anthropic-ai/sdk';
import crypto from 'crypto';
import { config } from '../config/env.js';
import { SYSTEM_PROMPT, createAnalysisUserPrompt } from '../prompts/resumeAnalysis.prompt.js';
import { parseAndValidateLLMOutput, getMockAnalysisResponse } from '../utils/jsonValidator.js';

// Simple in-memory cache for identical (resume + JD) analysis requests (TTL: 1 hour)
const analysisCache = new Map();
const CACHE_TTL_MS = 60 * 60 * 1000;

function generateCacheKey(resumeText, jobDescription) {
  const hash = crypto.createHash('sha256');
  hash.update(`${resumeText}:::${jobDescription}`);
  return hash.digest('hex');
}

/**
 * Orchestrates LLM analysis call with Anthropic API, caching, JSON validation, and retry logic.
 * 
 * @param {string} resumeText - Extracted resume text
 * @param {string} jobDescription - Job description text
 * @returns {Promise<object>} Structured analysis result
 */
export async function analyzeResumeWithLLM(resumeText, jobDescription) {
  // Check cache first
  const cacheKey = generateCacheKey(resumeText, jobDescription);
  const cached = analysisCache.get(cacheKey);

  if (cached && (Date.now() - cached.timestamp < CACHE_TTL_MS)) {
    console.log('[Cache Hit] Returning cached analysis result.');
    return { ...cached.data, cached: true };
  }

  // Fallback to Mock response if ANTHROPIC_API_KEY is not configured
  if (!config.anthropicApiKey || config.anthropicApiKey.trim() === '') {
    console.warn('[LLM Orchestrator] ANTHROPIC_API_KEY not configured. Falling back to realistic Mock response mode.');
    const mockData = getMockAnalysisResponse(resumeText, jobDescription);
    analysisCache.set(cacheKey, { timestamp: Date.now(), data: mockData });
    return mockData;
  }

  const anthropic = new Anthropic({ apiKey: config.anthropicApiKey });
  const userPrompt = createAnalysisUserPrompt(resumeText, jobDescription);

  let attempt = 0;
  const maxAttempts = 2;
  let lastError = null;

  while (attempt < maxAttempts) {
    attempt++;
    try {
      console.log(`[LLM Orchestrator] Calling Anthropic Claude API (Attempt ${attempt}/${maxAttempts})...`);
      
      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        temperature: 0.2, // Low temperature for consistent JSON output
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: attempt === 1 
              ? userPrompt 
              : `${userPrompt}\n\n[RETRY NOTICE]: Your previous response failed JSON schema validation (${lastError?.message}). Please ensure your output is strict, valid JSON conforming exactly to the requested schema with no surrounding text or markdown formatting.`
          }
        ]
      });

      const responseText = response.content?.[0]?.text || '';
      const validatedData = parseAndValidateLLMOutput(responseText);

      // Store in cache
      analysisCache.set(cacheKey, { timestamp: Date.now(), data: validatedData });
      return validatedData;

    } catch (err) {
      console.error(`[LLM Orchestrator] Attempt ${attempt} failed: ${err.message}`);
      lastError = err;
      if (attempt === maxAttempts) {
        console.warn('[LLM Orchestrator] Maximum LLM retry attempts reached. Using safe fallback response.');
        return getMockAnalysisResponse(resumeText, jobDescription);
      }
    }
  }

  return getMockAnalysisResponse(resumeText, jobDescription);
}
