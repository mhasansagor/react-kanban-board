// ============================================================
// ProgressUpdateModal — add hourly / daily update to a task
// ============================================================

import { useState, useEffect } from 'react'
import { Clock, Calendar } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'
import Input from '../common/Input'
import Textarea from '../common/Textarea'
import { UPDATE_TYPE } from '../../constants'
import { cn } from '../../utils/helpers'

export default function ProgressUpdateModal({
  isOpen,
  onClose,
  onSubmit,
  taskTitle = '',
  defaultType = UPDATE_TYPE.HOURLY,
}) {
  const [type, setType] = useState(defaultType)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setType(defaultType)
      setTitle('')
      setDescription('')
      setError('')
    }
  }, [isOpen, defaultType])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Update title is required')
      return
    }
    onSubmit({
      type,
      title: title.trim(),
      description: description.trim(),
    })
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Progress Update"
      description={taskTitle ? `Logging progress for "${taskTitle}"` : ''}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Add Update
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type selector */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Update Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType(UPDATE_TYPE.HOURLY)}
              className={cn(
                'flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all',
                type === UPDATE_TYPE.HOURLY
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              )}
            >
              <div
                className={cn(
                  'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
                  type === UPDATE_TYPE.HOURLY
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                )}
              >
                <Clock size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Hourly Update
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Quick progress note
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setType(UPDATE_TYPE.DAILY)}
              className={cn(
                'flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all',
                type === UPDATE_TYPE.DAILY
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              )}
            >
              <div
                className={cn(
                  'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
                  type === UPDATE_TYPE.DAILY
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                )}
              >
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Daily Update
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  End-of-day summary
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Title */}
        <Input
          label="Update Title *"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={
            type === UPDATE_TYPE.HOURLY
              ? 'e.g. 10:00 AM — Finished login UI'
              : 'e.g. Completed authentication flow'
          }
          error={error}
          autoFocus
        />

        {/* Description */}
        <Textarea
          label="Description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What did you do? Any blockers? (optional)"
          rows={3}
        />
      </form>
    </Modal>
  )
}
