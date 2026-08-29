import React, { useState } from 'react';
import { Sparkles, Copy, Check, ArrowRight, Lightbulb } from 'lucide-react';

export function BulletSuggestions({ improvements = [] }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  if (!improvements || improvements.length === 0) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-xl">
        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Bullet Point Recommendations
        </h3>
        <p className="text-slate-400 text-sm italic">
          No bullet point rewrites generated for this analysis.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
      <div className="border-b border-slate-800 pb-6">
        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Tailored Resume Bullet Rewrites
        </h3>
        <p className="text-slate-400 text-xs mt-1">
          Grounded, impact-driven rewrites incorporating ATS keywords and action verbs.
        </p>
      </div>

      <div className="space-y-6">
        {improvements.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 transition hover:border-slate-700/80 space-y-4"
          >
            {/* Side-by-Side Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Original Bullet */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Original Resume Bullet
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  "{item.original}"
                </p>
              </div>

              {/* Improved Bullet */}
              <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                    Improved ATS Bullet
                  </span>
                  <button
                    onClick={() => handleCopy(item.improved, idx)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 text-xs font-medium rounded-lg transition"
                    title="Copy improved bullet to clipboard"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-indigo-100 font-medium leading-relaxed">
                  "{item.improved}"
                </p>
              </div>
            </div>

            {/* Explanation / Rationale */}
            {item.reason && (
              <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-3 flex items-start gap-2.5 text-xs text-slate-400">
                <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-300 font-semibold">Why this works: </strong>
                  {item.reason}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
