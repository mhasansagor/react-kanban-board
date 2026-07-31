// ============================================================
// ProgressTimeline — grouped progress updates display
// ============================================================

import { Clock, Calendar, Trash2, MessageSquare } from 'lucide-react'
import { groupUpdates } from '../../utils/calculate'
import { UPDATE_TYPE } from '../../constants'
import { formatHourLabel, formatDailyDate, formatRelativeTime } from '../../utils/format'
import EmptyState from '../common/EmptyState'
import { cn } from '../../utils/helpers'

export default function ProgressTimeline({ updates = [], onDelete }) {
  if (!updates || updates.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No progress updates yet"
        description="Add hourly or daily updates to track your work on this task."
      />
    )
  }

  const groups = groupUpdates(updates)

  return (
    <div className="space-y-6">
      {groups.map((group, gIdx) => (
        <div key={gIdx} className="relative">
          {/* Day header */}
          <div className="flex items-center gap-2 mb-3 sticky top-0 bg-white dark:bg-slate-900 py-2 z-10">
            <div className="w-2 h-2 rounded-full bg-brand-500" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {formatDailyDate(group.date)}
            </h4>
            <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
            <span className="text-xs text-slate-400">
              {group.updates.length} update{group.updates.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Updates list */}
          <div className="space-y-2.5 pl-4 border-l-2 border-slate-100 dark:border-slate-800 ml-[3px]">
            {group.updates.map((u) => {
              const isHourly = u.type === UPDATE_TYPE.HOURLY
              return (
                <div
                  key={u.id}
                  className="relative group bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {/* Dot connector */}
                  <div
                    className={cn(
                      'absolute -left-[18px] top-4 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900',
                      isHourly ? 'bg-amber-500' : 'bg-brand-500'
                    )}
                  />

                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      {isHourly ? (
                        <Clock size={13} className="text-amber-500" />
                      ) : (
                        <Calendar size={13} className="text-brand-500" />
                      )}
                      <span
                        className={cn(
                          'text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded',
                          isHourly
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                            : 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
                        )}
                      >
                        {isHourly ? 'Hourly' : 'Daily'}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {isHourly ? formatHourLabel(u.createdAt) : formatRelativeTime(u.createdAt)}
                      </span>
                    </div>
                    {onDelete && (
                      <button
                        onClick={() => onDelete(u.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all"
                        aria-label="Delete update"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {u.title}
                  </p>
                  {u.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {u.description}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
