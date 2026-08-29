import { useState } from 'react';
import { analyzeResume } from '../services/api';

export function useResumeAnalysis() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const runAnalysis = async (file, jobDescription) => {
    setStatus('loading');
    setError(null);
    setData(null);

    try {
      const result = await analyzeResume(file, jobDescription);
      setData(result);
      setStatus('success');
    } catch (err) {
      console.error('[useResumeAnalysis Error]', err);
      setError(err.message || 'An error occurred while analyzing the resume.');
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setData(null);
    setError(null);
  };

  return {
    status,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
    data,
    error,
    runAnalysis,
    reset
  };
}
