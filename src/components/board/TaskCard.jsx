// ============================================================
// TaskCard — draggable Kanban card with separate drag handle
// ============================================================

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  Calendar,
  MessageSquare,
  GripVertical,
  AlertTriangle,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { PRIORITY_OPTIONS, TASK_STATUS } from '../../constants'
import { cn, pickTagColor, truncate } from '../../utils/helpers'
import { formatRelativeTime, isOverdue, isNearDeadline, formatDate } from '../../utils/format'
import Badge from '../common/Badge'

export default function TaskCard({ task, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const priority = PRIORITY_OPTIONS.find((p) => p.value === task.priority) || PRIORITY_OPTIONS[1]
  const overdue = task.status !== TASK_STATUS.DONE && task.dueDate && isOverdue(task.dueDate)
  const nearDeadline =
    task.status !== TASK_STATUS.DONE && task.dueDate && isNearDeadline(task.dueDate) && !overdue
  const updateCount = (task.progressUpdates || []).length

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 cursor-pointer',
        'hover:shadow-md hover:border-brand-300 dark:hover:border-brand-600 transition-all duration-200',
        'animate-fade-in',
        isDragging && 'opacity-50 rotate-2 shadow-xl scale-105',
        overdue && 'border-l-4 border-l-red-500'
      )}
      onClick={() => onClick?.(task)}
      {...attributes}
    >
      {/* Top: priority + drag handle */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <Badge className={priority.badge} dot dotClass={priority.dot}>
          {priority.label}
        </Badge>
        {/* Dedicated drag handle - this is the only part that triggers drag */}
        <button
          ref={setActivatorNodeRef}
          {...listeners}
          className="p-0.5 text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 cursor-grab active:cursor-grabbing"
          aria-label="Drag task"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical size={14} />
        </button>
      </div>

      {/* Title */}
      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5 leading-snug">
        {task.title}
      </h4>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
          {truncate(task.description, 100)}
        </p>
      )}

      {/* Tags */}
      {(task.tags || []).length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={cn(
                'px-1.5 py-0.5 rounded text-[10px] font-medium',
                pickTagColor(tag)
              )}
            >
              #{tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-500 dark:text-slate-400">
              +{task.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer: due date + updates */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
        <div className="flex items-center gap-2 min-w-0">
          {task.dueDate && (
            <div
              className={cn(
                'flex items-center gap-1 text-[11px] font-medium',
                overdue
                  ? 'text-red-600 dark:text-red-400'
                  : nearDeadline
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              {overdue ? <AlertTriangle size={11} /> : <Calendar size={11} />}
              {formatDate(task.dueDate)}
            </div>
          )}
          {updateCount > 0 && (
            <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <MessageSquare size={11} />
              {updateCount}
            </div>
          )}
          {task.status === TASK_STATUS.DONE && (
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={11} />
              Done
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 flex-shrink-0">
          <Clock size={10} />
          {formatRelativeTime(task.updatedAt)}
        </div>
      </div>
    </div>
  )
}
