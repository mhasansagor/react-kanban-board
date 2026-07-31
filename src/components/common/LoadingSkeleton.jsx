// ============================================================
// LoadingSkeleton — animated placeholder for loading states
// ============================================================

import { cn } from '../../utils/helpers'

export default function LoadingSkeleton({ className = '', lines = 3, card = false }) {
  if (card) {
    return (
      <div className="card-base p-5 animate-pulse">
        <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2" />
        <div className="h-3 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    )
  }
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"
          style={{ width: `${100 - i * 10}%` }}
        />
      ))}
    </div>
  )
}
