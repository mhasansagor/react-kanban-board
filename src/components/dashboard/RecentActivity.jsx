// ============================================================
// RecentActivity — feed of recent task events
// ============================================================

import {
  CheckCircle2,
  Edit3,
  Plus,
  Clock,
  Calendar,
  MessageSquare,
} from 'lucide-react'
import { formatRelativeTime } from '../../utils/format'
import EmptyState from '../common/EmptyState'
import { cn, truncate } from '../../utils/helpers'

const ACTIVITY_META = {
  task_created: { icon: Plus, color: 'text-brand-600 bg-brand-100 dark:bg-brand-900/40 dark:text-brand-300' },
  task_completed: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40 dark:text-emerald-300' },
  task_updated: { icon: Edit3, color: 'text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300' },
  hourly_update: { icon: Clock, color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/40 dark:text-amber-300' },
  daily_update: { icon: Calendar, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/40 dark:text-purple-300' },
}

const ACTIVITY_LABEL = {
  task_created: 'Created task',
  task_completed: 'Completed task',
  task_updated: 'Updated task',
  hourly_update: 'Hourly update',
  daily_update: 'Daily update',
}

export default function RecentActivity({ activities = [], onTaskClick }) {
  if (!activities || activities.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No activity yet"
        description="Activity from your tasks will appear here."
      />
    )
  }

  return (
    <div className="space-y-3">
      {activities.slice(0, 8).map((activity, idx) => {
        const meta = ACTIVITY_META[activity.type] || ACTIVITY_META.task_updated
        const Icon = meta.icon
        return (
          <div key={idx} className="flex items-start gap-3 group">
            <div
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                meta.color
              )}
            >
              <Icon size={14} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-700 dark:text-slate-200">
                <span className="font-medium">{ACTIVITY_LABEL[activity.type]}</span>{' '}
                <button
                  onClick={() => onTaskClick?.({ id: activity.taskId, title: activity.taskTitle })}
                  className="text-brand-600 dark:text-brand-400 hover:underline font-medium"
                >
                  {truncate(activity.taskTitle, 40)}
                </button>
              </p>
              {activity.updateTitle && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {activity.updateTitle}
                </p>
              )}
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                {formatRelativeTime(activity.timestamp)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
