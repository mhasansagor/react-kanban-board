// ============================================================
// Column — Kanban column with droppable area
// ============================================================

import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Plus, MoreHorizontal } from 'lucide-react'
import TaskCard from './TaskCard'
import { cn } from '../../utils/helpers'
import EmptyState from '../common/EmptyState'

export default function Column({ column, tasks, onTaskClick, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="flex flex-col w-full sm:w-80 flex-shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className={cn('w-2 h-2 rounded-full', column.dot)} />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {column.title}
          </h3>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onAddTask?.(column.id)}
            className="p-1 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            aria-label={`Add task to ${column.title}`}
          >
            <Plus size={16} />
          </button>
          <button className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Drop zone + cards */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 min-h-[200px] p-2 rounded-2xl border-2 border-dashed transition-colors space-y-2.5',
          isOver
            ? 'border-brand-400 bg-brand-50/50 dark:bg-brand-900/10'
            : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30',
          tasks.length === 0 && 'flex items-center justify-center'
        )}
      >
        {tasks.length === 0 ? (
          <EmptyState
            title="No tasks"
            description={`Drop tasks here or click + to add one.`}
            className="text-center py-8"
          />
        ) : (
          <SortableContext
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onClick={onTaskClick} />
            ))}
          </SortableContext>
        )}
      </div>
    </div>
  )
}
