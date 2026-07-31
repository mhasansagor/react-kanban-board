// ============================================================
// FilterPanel — status / priority / tag / sort dropdowns
// ============================================================

import { Filter, RotateCcw } from 'lucide-react'
import Select from './Select'
import Button from './Button'
import { STATUS_COLUMNS, PRIORITY_OPTIONS, SORT_OPTIONS } from '../../constants'

export default function FilterPanel({
  status,
  priority,
  tag,
  sort,
  onStatusChange,
  onPriorityChange,
  onTagChange,
  onSortChange,
  onReset,
  availableTags = [],
  showSort = true,
}) {
  const hasActiveFilter =
    status !== 'all' || priority !== 'all' || tag !== 'all'

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 px-2">
        <Filter size={16} />
        <span className="hidden sm:inline">Filters</span>
      </div>

      <Select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="!w-auto !py-2 text-sm"
        aria-label="Status filter"
      >
        <option value="all">All Status</option>
        {STATUS_COLUMNS.map((c) => (
          <option key={c.id} value={c.id}>
            {c.title}
          </option>
        ))}
      </Select>

      <Select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        className="!w-auto !py-2 text-sm"
        aria-label="Priority filter"
      >
        <option value="all">All Priority</option>
        {PRIORITY_OPTIONS.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </Select>

      {availableTags.length > 0 && (
        <Select
          value={tag}
          onChange={(e) => onTagChange(e.target.value)}
          className="!w-auto !py-2 text-sm"
          aria-label="Tag filter"
        >
          <option value="all">All Tags</option>
          {availableTags.map((t) => (
            <option key={t} value={t}>
              #{t}
            </option>
          ))}
        </Select>
      )}

      {showSort && (
        <Select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="!w-auto !py-2 text-sm"
          aria-label="Sort by"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
      )}

      {hasActiveFilter && (
        <Button variant="ghost" size="sm" onClick={onReset} className="!text-slate-500">
          <RotateCcw size={14} />
          Reset
        </Button>
      )}
    </div>
  )
}
