import { z } from 'zod';

export const analysisResponseSchema = z.object({
  score: z.number().min(0).max(100),
  scoreReasoning: z.string().min(1),
  missingKeywords: z.array(z.string()).default([]),
  weakKeywords: z.array(z.string()).default([]),
  bulletImprovements: z.array(
    z.object({
      original: z.string().min(1),
      improved: z.string().min(1),
      reason: z.string().min(1)
    })
  ).default([])
});

/**
 * Clean and parse JSON text safely from LLM raw string.
 * Strips codeblocks and trailing non-JSON content.
 * 
 * @param {string} rawString 
 * @returns {object} Validated analysis object
 */
export function parseAndValidateLLMOutput(rawString) {
  if (!rawString || typeof rawString !== 'string') {
    throw new Error('LLM output is empty or not a string.');
  }

  // Strip Markdown code fencing if present
  let cleaned = rawString
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  // Find first '{' and last '}'
  const startIdx = cleaned.indexOf('{');
  const endIdx = cleaned.lastIndexOf('}');

  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    cleaned = cleaned.substring(startIdx, endIdx + 1);
  }

  const jsonObject = JSON.parse(cleaned);
  return analysisResponseSchema.parse(jsonObject);
}

/**
 * Generates a realistic mock fallback response for testing when API key is unconfigured or during API failure recovery.
 */
export function getMockAnalysisResponse(resumeText = '', jobDescription = '') {
  return {
    score: 78,
    scoreReasoning: "The candidate demonstrates strong software development background matching the primary stack requirements, but lacks explicit details on cloud architecture and automated CI/CD pipeline configuration required in the job description.",
    missingKeywords: [
      "Kubernetes",
      "Terraform",
      "GraphQL",
      "Microservices Architecture",
      "CI/CD Pipelines"
    ],
    weakKeywords: [
      "Docker",
      "Agile/Scrum",
      "Unit Testing",
      "RESTful API Design"
    ],
    bulletImprovements: [
      {
        original: "Responsible for building web applications using React and Node.js.",
        improved: "Engineered scalable responsive web applications using React and Node.js, improving page render speeds by 35% across 50k+ monthly active users.",
        reason: "Replaced generic responsibility language with strong action verbs, quantifiable metrics, and specific scale context."
      },
      {
        original: "Worked on API performance and fixed bugs in database queries.",
        improved: "Optimized SQL database queries and implemented Redis caching layer, reducing API endpoint latency from 450ms to 120ms.",
        reason: "Specified concrete technical solutions and measured performance improvements."
      },
      {
        original: "Collaborated with team members to ship features.",
        improved: "Partnered across cross-functional teams in an Agile environment to ship 12+ high-priority production features on tight quarterly release deadlines.",
        reason: "Highlighted collaboration framework, volume of delivery, and commitment to business deadlines."
      }
    ]
  };
}
