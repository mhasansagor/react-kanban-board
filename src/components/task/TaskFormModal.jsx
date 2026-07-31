// ============================================================
// TaskFormModal — used for both create and edit
// ============================================================

import { useState, useEffect } from 'react'
import { X, Plus, Check } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'
import Input from '../common/Input'
import Textarea from '../common/Textarea'
import Select from '../common/Select'
import {
  TASK_PRIORITY,
  TASK_STATUS,
  STATUS_COLUMNS,
  PRIORITY_OPTIONS,
} from '../../constants'
import { cn } from '../../utils/helpers'
import toast from 'react-hot-toast'

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: TASK_PRIORITY.MEDIUM,
  status: TASK_STATUS.TODO,
  dueDate: '',
  tags: [],
}

export default function TaskFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialTask = null,
  mode = 'create', // 'create' or 'edit'
  defaultStatus = TASK_STATUS.TODO,
}) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [tagInput, setTagInput] = useState('')

  // Reset form whenever modal opens or task changes
  useEffect(() => {
    if (!isOpen) return
    if (initialTask) {
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        priority: initialTask.priority || TASK_PRIORITY.MEDIUM,
        status: initialTask.status || TASK_STATUS.TODO,
        dueDate: initialTask.dueDate
          ? new Date(initialTask.dueDate).toISOString().slice(0, 10)
          : '',
        tags: [...(initialTask.tags || [])],
      })
    } else {
      setForm({ ...EMPTY_FORM, status: defaultStatus })
    }
    setErrors({})
    setTagInput('')
  }, [isOpen, initialTask, defaultStatus])

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }))
  }

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
    if (!tag) return
    if (form.tags.includes(tag)) {
      setTagInput('')
      return
    }
    if (tag.length > 20) {
      toast.error('Tag too long (max 20 chars)')
      return
    }
    update('tags', [...form.tags, tag])
    setTagInput('')
  }

  const removeTag = (tag) => {
    update('tags', form.tags.filter((t) => t !== tag))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) {
      errs.title = 'Task title is required'
    } else if (form.title.trim().length > 100) {
      errs.title = 'Title must be 100 characters or less'
    }
    if (!form.priority) {
      errs.priority = 'Priority is required'
    }
    if (form.dueDate) {
      const d = new Date(form.dueDate)
      if (isNaN(d.getTime())) errs.dueDate = 'Invalid date'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      tags: form.tags,
    }
    onSubmit(payload)
    onClose()
  }

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && !tagInput && form.tags.length > 0) {
      removeTag(form.tags[form.tags.length - 1])
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit Task' : 'Create New Task'}
      description={
        mode === 'edit'
          ? 'Update task details below.'
          : 'Fill in the details to create a new task.'
      }
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {mode === 'edit' ? 'Save Changes' : 'Create Task'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <Input
          label="Task Title *"
          name="title"
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="e.g. Implement login page"
          error={errors.title}
          maxLength={100}
          autoFocus
        />

        {/* Description */}
        <Textarea
          label="Description"
          name="description"
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="Add more details about this task (optional)..."
          rows={3}
        />

        {/* Status + Priority */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Status"
            name="status"
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
          >
            {STATUS_COLUMNS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Select>

          <Select
            label="Priority *"
            name="priority"
            value={form.priority}
            onChange={(e) => update('priority', e.target.value)}
            error={errors.priority}
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </Select>
        </div>

        {/* Due date */}
        <Input
          label="Due Date"
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={(e) => update('dueDate', e.target.value)}
          error={errors.dueDate}
        />

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Tags
          </label>
          <div
            className={cn(
              'input-base flex flex-wrap gap-1.5 items-center min-h-[44px]',
              'focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent'
            )}
          >
            {form.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-brand-900 dark:hover:text-brand-100"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              onBlur={addTag}
              placeholder={form.tags.length === 0 ? 'Type a tag and press Enter' : ''}
              className="flex-1 min-w-[120px] bg-transparent border-0 outline-none text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400"
            />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Press Enter or comma to add a tag. Backspace removes the last one.
          </p>
        </div>
      </form>
    </Modal>
  )
}
