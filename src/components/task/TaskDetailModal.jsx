// ============================================================
// TaskDetailModal — full task view with metadata + updates + actions
// ============================================================

import { useState } from 'react'
import {
  Calendar,
  Clock,
  CheckCircle2,
  Edit3,
  Copy,
  Trash2,
  Plus,
  Tag as TagIcon,
  AlertTriangle,
  Timer,
} from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'
import Badge from '../common/Badge'
import ProgressTimeline from './ProgressTimeline'
import ProgressUpdateModal from './ProgressUpdateModal'
import ConfirmDialog from '../common/ConfirmDialog'
import {
  STATUS_COLUMNS,
  PRIORITY_OPTIONS,
  TASK_STATUS,
  UPDATE_TYPE,
} from '../../constants'
import { cn, pickTagColor } from '../../utils/helpers'
import {
  formatDate,
  formatTime,
  formatDateTime,
  formatDuration,
  isOverdue,
  isNearDeadline,
} from '../../utils/format'
import toast from 'react-hot-toast'

export default function TaskDetailModal({
  task,
  isOpen,
  onClose,
  onEdit,
  onDuplicate,
  onDelete,
  onAddProgress,
  onDeleteProgress,
  onMoveTask,
}) {
  const [progressModalOpen, setProgressModalOpen] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [defaultUpdateType, setDefaultUpdateType] = useState(UPDATE_TYPE.HOURLY)

  if (!task) return null

  const status = STATUS_COLUMNS.find((s) => s.id === task.status)
  const priority = PRIORITY_OPTIONS.find((p) => p.value === task.priority)
  const overdue = task.status !== TASK_STATUS.DONE && task.dueDate && isOverdue(task.dueDate)
  const nearDeadline =
    task.status !== TASK_STATUS.DONE && task.dueDate && isNearDeadline(task.dueDate) && !overdue

  const openProgressModal = (type) => {
    setDefaultUpdateType(type)
    setProgressModalOpen(true)
  }

  const handleDelete = () => {
    onDelete?.(task.id)
    onClose()
  }

  const handleDuplicate = () => {
    onDuplicate?.(task.id)
    onClose()
    toast.success('Task duplicated')
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="xl"
        showClose={true}
        title={null}
        description={null}
        className="!p-0"
      >
        <div className="space-y-5">
          {/* Header section */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <Badge className={status?.badge} dot dotClass={status?.dot}>
                  {status?.title}
                </Badge>
                <Badge className={priority?.badge} dot dotClass={priority?.dot}>
                  {priority?.label}
                </Badge>
                {overdue && (
                  <Badge className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300">
                    <AlertTriangle size={11} className="mr-1" />
                    Overdue
                  </Badge>
                )}
                {nearDeadline && (
                  <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                    Due soon
                  </Badge>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {task.title}
              </h2>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Button variant="ghost" size="icon" onClick={() => onEdit?.(task)} aria-label="Edit">
                <Edit3 size={16} />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleDuplicate} aria-label="Duplicate">
                <Copy size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteConfirmOpen(true)}
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                aria-label="Delete"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>

          {/* Two-column layout: meta + description */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left: description */}
            <div className="lg:col-span-2 space-y-4">
              {task.description ? (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Description
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {task.description}
                  </p>
                </div>
              ) : (
                <div className="text-sm text-slate-400 dark:text-slate-500 italic">
                  No description provided.
                </div>
              )}

              {/* Done banner */}
              {task.status === TASK_STATUS.DONE && task.completedAt && (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      Completed
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">Date</p>
                      <p className="text-emerald-800 dark:text-emerald-200">
                        {formatDate(task.completedAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">Time</p>
                      <p className="text-emerald-800 dark:text-emerald-200">
                        {formatTime(task.completedAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">Duration</p>
                      <p className="text-emerald-800 dark:text-emerald-200">
                        {formatDuration(task.createdAt, task.completedAt)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Progress updates */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Progress Updates ({(task.progressUpdates || []).length})
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openProgressModal(UPDATE_TYPE.HOURLY)}
                    >
                      <Clock size={13} />
                      Hourly
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openProgressModal(UPDATE_TYPE.DAILY)}
                    >
                      <Calendar size={13} />
                      Daily
                    </Button>
                  </div>
                </div>
                <ProgressTimeline
                  updates={task.progressUpdates}
                  onDelete={(updateId) => onDeleteProgress?.(task.id, updateId)}
                />
              </div>
            </div>

            {/* Right: meta */}
            <div className="space-y-4">
              {/* Quick status move */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Move to
                </p>
                <div className="space-y-1">
                  {STATUS_COLUMNS.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => {
                        onMoveTask?.(task.id, col.id)
                        toast.success(`Moved to ${col.title}`)
                      }}
                      disabled={col.id === task.status}
                      className={cn(
                        'w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm transition-colors',
                        col.id === task.status
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium cursor-default'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
                      )}
                    >
                      <span className={cn('w-2 h-2 rounded-full', col.dot)} />
                      {col.title}
                      {col.id === task.status && <CheckCircle2 size={13} className="ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-3">
                {task.dueDate && (
                  <MetaRow
                    icon={Calendar}
                    label="Due Date"
                    value={formatDate(task.dueDate)}
                    valueClass={
                      overdue
                        ? 'text-red-600 dark:text-red-400'
                        : nearDeadline
                        ? 'text-amber-600 dark:text-amber-400'
                        : ''
                    }
                  />
                )}
                <MetaRow
                  icon={Clock}
                  label="Created"
                  value={formatDateTime(task.createdAt)}
                />
                <MetaRow
                  icon={Edit3}
                  label="Last Updated"
                  value={formatDateTime(task.updatedAt)}
                />
                {task.status === TASK_STATUS.DONE && task.completedAt && (
                  <MetaRow
                    icon={CheckCircle2}
                    label="Completed"
                    value={formatDateTime(task.completedAt)}
                    valueClass="text-emerald-600 dark:text-emerald-400"
                  />
                )}
                {task.status === TASK_STATUS.DONE && task.completedAt && (
                  <MetaRow
                    icon={Timer}
                    label="Total Duration"
                    value={formatDuration(task.createdAt, task.completedAt)}
                    valueClass="font-semibold"
                  />
                )}
              </div>

              {/* Tags */}
              {(task.tags || []).length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    <TagIcon size={12} />
                    Tags
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {task.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          'px-2 py-0.5 rounded-md text-xs font-medium',
                          pickTagColor(tag)
                        )}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Modal>

      {/* Progress update modal */}
      <ProgressUpdateModal
        isOpen={progressModalOpen}
        onClose={() => setProgressModalOpen(false)}
        onSubmit={(data) => {
          onAddProgress?.(task.id, data)
          toast.success('Progress update added')
        }}
        taskTitle={task.title}
        defaultType={defaultUpdateType}
      />

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete this task?"
        message={`"${task.title}" will be permanently removed. This action cannot be undone.`}
        confirmLabel="Delete Task"
      />
    </>
  )
}

function MetaRow({ icon: Icon, label, value, valueClass = '' }) {
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
        <Icon size={13} />
        <span className="text-xs">{label}</span>
      </div>
      <span className={cn('text-slate-700 dark:text-slate-200 font-medium text-xs', valueClass)}>
        {value}
      </span>
    </div>
  )
}
