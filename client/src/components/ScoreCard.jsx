import React from 'react';
import { Award, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export function ScoreCard({ score = 0, reasoning = '' }) {
  const safeScore = Math.min(100, Math.max(0, Math.round(score)));

  // Score threshold styling
  let scoreColor = 'text-emerald-400';
  let strokeColor = '#10b981'; // emerald-500
  let bgGlow = 'bg-emerald-500/10 border-emerald-500/20';
  let badgeLabel = 'Excellent Match';
  let BadgeIcon = CheckCircle;

  if (safeScore < 60) {
    scoreColor = 'text-rose-400';
    strokeColor = '#f43f5e'; // rose-500
    bgGlow = 'bg-rose-500/10 border-rose-500/20';
    badgeLabel = 'Needs Optimization';
    BadgeIcon = AlertTriangle;
  } else if (safeScore < 80) {
    scoreColor = 'text-amber-400';
    strokeColor = '#f59e0b'; // amber-500
    bgGlow = 'bg-amber-500/10 border-amber-500/20';
    badgeLabel = 'Good Match';
    BadgeIcon = Info;
  }

  // SVG Circle calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-xl">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* SVG Radial Score Ring */}
        <div className="relative flex-shrink-0 w-44 h-44 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              className="text-slate-800"
              strokeWidth="14"
              stroke="currentColor"
              fill="transparent"
            />
            {/* Progress Arc */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={strokeColor}
              strokeWidth="14"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-4xl font-black tracking-tight ${scoreColor}`}>
              {safeScore}%
            </span>
            <span className="text-xs uppercase font-bold text-slate-500 tracking-wider mt-1">
              ATS Match
            </span>
          </div>
        </div>

        {/* Score Details & Reasoning */}
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${bgGlow} ${scoreColor}`}>
              <BadgeIcon size={16} />
              <span>{badgeLabel}</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Award size={14} className="text-indigo-400" /> Grounded Analysis
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-100">Overall Qualification Fit</h3>
          <p className="text-slate-300 text-sm leading-relaxed bg-slate-950/50 border border-slate-800/80 p-4 rounded-2xl">
            {reasoning || 'No analysis breakdown provided.'}
          </p>
        </div>
      </div>
    </div>
  );
}
