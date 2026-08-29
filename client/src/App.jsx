import React from 'react';
import { useResumeAnalysis } from './hooks/useResumeAnalysis';
import { UploadForm } from './components/UploadForm';
import { ScoreCard } from './components/ScoreCard';
import { KeywordGaps } from './components/KeywordGaps';
import { BulletSuggestions } from './components/BulletSuggestions';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Sparkles, FileText, ArrowLeft, RefreshCw, AlertCircle, ShieldCheck } from 'lucide-react';

export default function App() {
  const { status, isLoading, isSuccess, isError, data, error, runAnalysis, reset } = useResumeAnalysis();

  const handleFormSubmit = (file, jobDescription) => {
    runAnalysis(file, jobDescription);
  };

  return (
    <ErrorBoundary onReset={reset}>
      <div className="min-h-screen flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
        {/* Navigation Header */}
        <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={reset}>
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
                  AI Resume Analyzer
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                    ATS Pro
                  </span>
                </h1>
                <p className="text-xs text-slate-400">Match score & ATS keyword gap optimizer</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="hidden sm:flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Zero Disk Storage (PII Safe)
              </span>
              {isSuccess && (
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-xl transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  New Analysis
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-6xl mx-auto px-6 py-10 flex-1 w-full space-y-10">
          {/* Welcome Header */}
          {status === 'idle' && (
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Powered by Claude AI
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
                Optimize Your Resume for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">ATS Algorithms</span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Upload your resume (PDF or Word) alongside target job requirements to unlock accurate fit scoring, missing keyword detection, and AI-tailored bullet points.
              </p>
            </div>
          )}

          {/* Error Banner */}
          {isError && (
            <div className="max-w-3xl mx-auto p-5 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-rose-200">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-rose-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm">Analysis Failed</h4>
                  <p className="text-xs text-rose-300/80">{error}</p>
                </div>
              </div>
              <button
                onClick={reset}
                className="px-4 py-2 bg-rose-600/30 hover:bg-rose-600/50 border border-rose-500/40 text-xs font-medium rounded-xl transition flex-shrink-0"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Form View */}
          {(status === 'idle' || isError) && (
            <UploadForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          )}

          {/* Loading View */}
          {isLoading && <LoadingSpinner />}

          {/* Results View */}
          {isSuccess && data && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center justify-between">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-indigo-400 transition"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Upload
                </button>
                {data.cached && (
                  <span className="text-[11px] text-amber-400/90 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                    ⚡ Instant Result (Cached)
                  </span>
                )}
              </div>

              {/* 1. Score Card */}
              <ScoreCard score={data.score} reasoning={data.scoreReasoning} />

              {/* 2. Keyword Gap Analysis */}
              <KeywordGaps
                missingKeywords={data.missingKeywords}
                weakKeywords={data.weakKeywords}
              />

              {/* 3. Bullet Suggestions */}
              <BulletSuggestions improvements={data.bulletImprovements} />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/60 bg-slate-950 py-6 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AI Resume Analyzer. Built for high-conversion job applications.</p>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
