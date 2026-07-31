// ============================================================
// CompletionRate — circular/linear progress display
// ============================================================

import { cn } from '../../utils/helpers'

export default function CompletionRate({ value = 0, total = 0, done = 0 }) {
  const clamped = Math.min(100, Math.max(0, value))
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Progress circle */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {clamped}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {done} / {total}
          </span>
        </div>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 text-center">
        Completion Rate
      </p>
      <p className="text-xs text-slate-400 mt-1 text-center">
        {done} of {total} tasks completed
      </p>
    </div>
  )
}
