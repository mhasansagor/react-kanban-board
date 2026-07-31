// ============================================================
// UpcomingTasks — list of tasks due soon
// ============================================================

import { Calendar, AlertTriangle, ArrowRight } from 'lucide-react'
import { formatDate, isOverdue, isNearDeadline } from '../../utils/format'
import { PRIORITY_OPTIONS, TASK_STATUS } from '../../constants'
import { cn, truncate } from '../../utils/helpers'
import EmptyState from '../common/EmptyState'
import Badge from '../common/Badge'

export default function UpcomingTasks({ tasks = [], onTaskClick, emptyMessage = 'No upcoming tasks' }) {
  if (!tasks || tasks.length === 0) {
    return (
      <EmptyState
        icon={Calendar}
        title="Nothing due"
        description={emptyMessage}
      />
    )
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => {
        const overdue = task.dueDate && isOverdue(task.dueDate)
        const near = task.dueDate && isNearDeadline(task.dueDate) && !overdue
        const priority = PRIORITY_OPTIONS.find((p) => p.value === task.priority)

        return (
          <button
            key={task.id}
            onClick={() => onTaskClick?.(task)}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
          >
            <div
              className={cn(
                'w-1 h-10 rounded-full flex-shrink-0',
                overdue ? 'bg-red-500' : near ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {truncate(task.title, 50)}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={cn(
                    'flex items-center gap-1 text-xs',
                    overdue
                      ? 'text-red-600 dark:text-red-400'
                      : near
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-500 dark:text-slate-400'
                  )}
                >
                  {overdue ? <AlertTriangle size={11} /> : <Calendar size={11} />}
                  {formatDate(task.dueDate)}
                </span>
                {priority && (
                  <Badge className={priority.badge}>{priority.label}</Badge>
                )}
              </div>
            </div>
            <ArrowRight
              size={14}
              className="text-slate-300 dark:text-slate-600 group-hover:text-brand-500 transition-colors flex-shrink-0"
            />
          </button>
        )
      })}
    </div>
  )
}
