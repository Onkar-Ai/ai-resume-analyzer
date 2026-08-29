import React, { useState, useEffect } from 'react';
import { Loader2, FileSearch, Sparkles, CheckCircle2 } from 'lucide-react';

const steps = [
  { label: 'Extracting text from document...', icon: FileSearch, duration: 2000 },
  { label: 'Analyzing ATS keywords & skill requirements...', icon: Sparkles, duration: 3500 },
  { label: 'Generating tailored bullet point improvements...', icon: CheckCircle2, duration: 4000 }
];

export function LoadingSpinner() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setActiveStep(1), steps[0].duration);
    const timer2 = setTimeout(() => setActiveStep(2), steps[0].duration + steps[1].duration);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-2xl backdrop-blur">
      <div className="relative w-20 h-20 mx-auto mb-6">
        <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl animate-pulse" />
        <div className="relative w-20 h-20 bg-indigo-600/10 rounded-full flex items-center justify-center border border-indigo-500/30">
          <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-100 mb-2">Analyzing Resume & Job Match</h3>
      <p className="text-slate-400 text-sm mb-8">
        Claude AI is evaluating your document for ATS keywords, alignment scoring, and high-impact bullet improvements.
      </p>

      <div className="space-y-4 text-left max-w-md mx-auto">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;

          return (
            <div
              key={idx}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                isCurrent
                  ? 'bg-indigo-950/40 border-indigo-500/40 text-indigo-200 shadow-sm'
                  : isDone
                  ? 'bg-slate-800/40 border-slate-700/50 text-slate-400'
                  : 'bg-slate-900/30 border-slate-800/30 text-slate-600'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${
                  isCurrent
                    ? 'bg-indigo-600 text-white'
                    : isDone
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-slate-800 text-slate-600'
                }`}
              >
                {isDone ? '✓' : idx + 1}
              </div>
              <span className="text-sm font-medium flex-1">{step.label}</span>
              {isCurrent && <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
