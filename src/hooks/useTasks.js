// ============================================================
// useTasks — convenience hook around taskStore
// ============================================================

import { useMemo } from 'react'
import { useTaskStore } from '../stores/taskStore'

export function useTasks() {
  const tasks = useTaskStore((s) => s.tasks)
  const searchQuery = useTaskStore((s) => s.searchQuery)
  const statusFilter = useTaskStore((s) => s.statusFilter)
  const priorityFilter = useTaskStore((s) => s.priorityFilter)
  const tagFilter = useTaskStore((s) => s.tagFilter)
  const sortBy = useTaskStore((s) => s.sortBy)

  const initForUser = useTaskStore((s) => s.initForUser)
  const clear = useTaskStore((s) => s.clear)
  const createTask = useTaskStore((s) => s.createTask)
  const updateTask = useTaskStore((s) => s.updateTask)
  const deleteTask = useTaskStore((s) => s.deleteTask)
  const duplicateTask = useTaskStore((s) => s.duplicateTask)
  const moveTask = useTaskStore((s) => s.moveTask)
  const addProgressUpdate = useTaskStore((s) => s.addProgressUpdate)
  const deleteProgressUpdate = useTaskStore((s) => s.deleteProgressUpdate)
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery)
  const setStatusFilter = useTaskStore((s) => s.setStatusFilter)
  const setPriorityFilter = useTaskStore((s) => s.setPriorityFilter)
  const setTagFilter = useTaskStore((s) => s.setTagFilter)
  const setSortBy = useTaskStore((s) => s.setSortBy)
  const resetFilters = useTaskStore((s) => s.resetFilters)

  // Derived: filtered + grouped tasks (memoized)
  const filteredTasks = useMemo(
    () => useTaskStore.getState().getFilteredTasks(),
    // Re-run whenever any of these change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tasks, searchQuery, statusFilter, priorityFilter, tagFilter, sortBy]
  )

  const tasksByColumn = useMemo(
    () => useTaskStore.getState().getTasksByColumn(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tasks, searchQuery, statusFilter, priorityFilter, tagFilter, sortBy]
  )

  const allTags = useMemo(
    () => useTaskStore.getState().getAllTags(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tasks]
  )

  return {
    tasks,
    filteredTasks,
    tasksByColumn,
    allTags,
    searchQuery,
    statusFilter,
    priorityFilter,
    tagFilter,
    sortBy,
    initForUser,
    clear,
    createTask,
    updateTask,
    deleteTask,
    duplicateTask,
    moveTask,
    addProgressUpdate,
    deleteProgressUpdate,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setTagFilter,
    setSortBy,
    resetFilters,
  }
}
