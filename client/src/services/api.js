import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json'
  }
});

/**
 * Uploads resume file + job description to backend API for analysis.
 * 
 * @param {File} resumeFile - Uploaded PDF or DOCX File object
 * @param {string} jobDescription - Job description text string
 * @returns {Promise<object>} Analysis results data object
 */
export async function analyzeResume(resumeFile, jobDescription) {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('jobDescription', jobDescription);

  try {
    const response = await api.post('/api/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 60000, // 60s timeout for LLM inference
    });

    if (response.data && response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data?.error || 'Analysis failed to produce valid results.');
    }
  } catch (error) {
    if (error.response) {
      // Server returned error status code
      const errorMessage = error.response.data?.error || `Server error (${error.response.status})`;
      throw new Error(errorMessage);
    } else if (error.request) {
      // Request was sent but no response received
      throw new Error('Network error: Unable to reach the analysis server. Please check your backend status.');
    } else {
      throw error;
    }
  }
}
