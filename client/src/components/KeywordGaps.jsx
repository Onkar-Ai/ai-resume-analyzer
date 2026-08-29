import React, { useState } from 'react';
import { Tag, AlertCircle, AlertTriangle, Search } from 'lucide-react';

export function KeywordGaps({ missingKeywords = [], weakKeywords = [] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filterKeywords = (list) => {
    if (!searchTerm.trim()) return list;
    return list.filter((kw) => kw.toLowerCase().includes(searchTerm.toLowerCase()));
  };

  const filteredMissing = filterKeywords(missingKeywords);
  const filteredWeak = filterKeywords(weakKeywords);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Tag className="w-5 h-5 text-indigo-400" />
            ATS Keyword Gap Analysis
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            Keywords extracted from the Job Description that should be incorporated into your resume.
          </p>
        </div>

        {/* Search filter input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Missing Keywords Section */}
        <div className="bg-slate-950/60 border border-rose-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              Missing Keywords ({missingKeywords.length})
            </h4>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-md">
              High Priority
            </span>
          </div>

          {filteredMissing.length === 0 ? (
            <p className="text-xs text-slate-500 italic">
              {missingKeywords.length === 0
                ? 'No critical missing keywords found! Great job.'
                : 'No matching keywords for filter.'}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {filteredMissing.map((kw, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs font-medium rounded-xl hover:bg-rose-500/20 transition"
                >
                  + {kw}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Weak Keywords Section */}
        <div className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-amber-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Underrepresented Keywords ({weakKeywords.length})
            </h4>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-md">
              Medium Priority
            </span>
          </div>

          {filteredWeak.length === 0 ? (
            <p className="text-xs text-slate-500 italic">
              {weakKeywords.length === 0
                ? 'No weak or underrepresented keywords identified.'
                : 'No matching keywords for filter.'}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {filteredWeak.map((kw, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-medium rounded-xl hover:bg-amber-500/20 transition"
                >
                  ~ {kw}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
