// ============================================================
// BoardPage — Kanban board page with search + filters
// ============================================================

import { Plus } from 'lucide-react'
import KanbanBoard from '../components/board/KanbanBoard'
import SearchBar from '../components/common/SearchBar'
import FilterPanel from '../components/common/FilterPanel'
import { useTasks } from '../hooks/useTasks'
import { TASK_STATUS } from '../constants'

export default function BoardPage({ onTaskClick, onCreateTask }) {
  const {
    allTags,
    searchQuery,
    statusFilter,
    priorityFilter,
    tagFilter,
    sortBy,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setTagFilter,
    setSortBy,
    resetFilters,
  } = useTasks()

  return (
    <div className="space-y-4">
      {/* Toolbar: search + filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by title or description..."
          />
        </div>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <FilterPanel
            status={statusFilter}
            priority={priorityFilter}
            tag={tagFilter}
            sort={sortBy}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
            onTagChange={setTagFilter}
            onSortChange={setSortBy}
            onReset={resetFilters}
            availableTags={allTags}
            showSort={false}
          />
          <button
            onClick={() => onCreateTask?.(TASK_STATUS.TODO)}
            className="btn-base bg-brand-600 hover:bg-brand-700 text-white lg:hidden"
          >
            <Plus size={16} />
            New
          </button>
        </div>
      </div>

      {/* Kanban board */}
      <KanbanBoard onTaskClick={onTaskClick} onAddTask={onCreateTask} />
    </div>
  )
}
