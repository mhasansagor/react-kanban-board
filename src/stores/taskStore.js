// ============================================================
// Task Store — CRUD + drag & drop + filters + progress updates
// ============================================================

import { create } from 'zustand'
import { STORAGE_KEYS, TASK_STATUS, UPDATE_TYPE } from '../constants'
import { loadUserTasks, saveUserTasks, saveToStorage, loadFromStorage } from '../utils/storage'
import { generateId } from '../utils/helpers'
import { searchTasks, filterTasks, sortTasks } from '../utils/calculate'

// Storage version migration — clear old seeded/mock data on first load
const STORAGE_VERSION = '2'
const storedVersion = loadFromStorage('kanban_version', '1')
if (storedVersion !== STORAGE_VERSION) {
  saveToStorage('kanban_tasks', {})
  saveToStorage('kanban_version', STORAGE_VERSION)
}

export const useTaskStore = create((set, get) => ({
  // ----- State -----
  tasks: [],
  currentUsername: null,

  // Filter / search / sort state
  searchQuery: '',
  statusFilter: 'all',
  priorityFilter: 'all',
  tagFilter: 'all',
  sortBy: 'createdAt_desc',

  // ----- Initialization -----

  /**
   * Initialize the store for the logged-in user.
   * Loads their tasks from localStorage, or starts with an empty board for new users.
   */
  initForUser: (username) => {
    if (!username) return
    const tasks = loadUserTasks(username) || []
    set({ tasks, currentUsername: username })
  },

  /**
   * Clear all tasks from memory (used on logout).
   */
  clear: () =>
    set({
      tasks: [],
      currentUsername: null,
      searchQuery: '',
      statusFilter: 'all',
      priorityFilter: 'all',
      tagFilter: 'all',
      sortBy: 'createdAt_desc',
    }),

  // ----- Persistence helper -----
  _persist: () => {
    const { tasks, currentUsername } = get()
    if (currentUsername) saveUserTasks(currentUsername, tasks)
  },

  // ----- CRUD -----

  /**
   * Create a new task.
   */
  createTask: (taskData) => {
    const now = new Date().toISOString()
    const newTask = {
      id: generateId(),
      title: taskData.title.trim(),
      description: (taskData.description || '').trim(),
      priority: taskData.priority || 'medium',
      status: taskData.status || TASK_STATUS.TODO,
      assignedUser: get().currentUsername,
      createdAt: now,
      updatedAt: now,
      dueDate: taskData.dueDate || null,
      completedAt: null,
      tags: taskData.tags || [],
      progressUpdates: [],
    }

    set((state) => ({ tasks: [newTask, ...state.tasks] }))
    get()._persist()
    return newTask
  },

  /**
   * Update an existing task by id.
   * If status moves to DONE, set completedAt; if it moves out of DONE, clear it.
   */
  updateTask: (id, updates) => {
    const now = new Date().toISOString()
    set((state) => ({
      tasks: state.tasks.map((t) => {
        if (t.id !== id) return t
        const next = { ...t, ...updates, updatedAt: now }
        // Auto-set / clear completedAt based on status changes
        if (updates.status === TASK_STATUS.DONE && t.status !== TASK_STATUS.DONE) {
          next.completedAt = now
        } else if (
          updates.status &&
          updates.status !== TASK_STATUS.DONE &&
          t.status === TASK_STATUS.DONE
        ) {
          next.completedAt = null
        }
        return next
      }),
    }))
    get()._persist()
  },

  /**
   * Delete a task by id.
   */
  deleteTask: (id) => {
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }))
    get()._persist()
  },

  /**
   * Duplicate a task — copy with a fresh id, status reset to TODO.
   */
  duplicateTask: (id) => {
    const original = get().tasks.find((t) => t.id === id)
    if (!original) return null
    const now = new Date().toISOString()
    const copy = {
      ...original,
      id: generateId(),
      title: `${original.title} (Copy)`,
      status: TASK_STATUS.TODO,
      completedAt: null,
      createdAt: now,
      updatedAt: now,
      progressUpdates: [],
    }
    set((state) => ({ tasks: [copy, ...state.tasks] }))
    get()._persist()
    return copy
  },

  /**
   * Move a task to a new status (used by drag & drop and dropdown).
   */
  moveTask: (id, newStatus) => {
    get().updateTask(id, { status: newStatus })
  },

  // ----- Progress Updates -----

  /**
   * Add a progress update to a task.
   */
  addProgressUpdate: (taskId, { type, title, description }) => {
    const update = {
      id: generateId(),
      type, // 'hourly' or 'daily'
      title: title.trim(),
      description: (description || '').trim(),
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              updatedAt: new Date().toISOString(),
              progressUpdates: [...(t.progressUpdates || []), update],
            }
          : t
      ),
    }))
    get()._persist()
    return update
  },

  /**
   * Delete a progress update.
   */
  deleteProgressUpdate: (taskId, updateId) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              progressUpdates: (t.progressUpdates || []).filter((u) => u.id !== updateId),
            }
          : t
      ),
    }))
    get()._persist()
  },

  // ----- Filter / Search / Sort setters -----

  setSearchQuery: (q) => set({ searchQuery: q }),
  setStatusFilter: (s) => set({ statusFilter: s }),
  setPriorityFilter: (p) => set({ priorityFilter: p }),
  setTagFilter: (t) => set({ tagFilter: t }),
  setSortBy: (s) => set({ sortBy: s }),
  resetFilters: () =>
    set({
      searchQuery: '',
      statusFilter: 'all',
      priorityFilter: 'all',
      tagFilter: 'all',
      sortBy: 'createdAt_desc',
    }),

  // ----- Derived selectors -----

  /**
   * Get the active tasks (after search/filter/sort).
   */
  getFilteredTasks: () => {
    const { tasks, searchQuery, statusFilter, priorityFilter, tagFilter, sortBy } = get()
    let result = [...tasks]
    result = searchTasks(result, searchQuery)
    result = filterTasks(result, {
      status: statusFilter,
      priority: priorityFilter,
      tag: tagFilter,
    })
    result = sortTasks(result, sortBy)
    return result
  },

  /**
   * Get tasks grouped by status (for the Kanban board).
   * Always returns all three columns even if empty.
   */
  getTasksByColumn: () => {
    const filtered = get().getFilteredTasks()
    return {
      [TASK_STATUS.TODO]: filtered.filter((t) => t.status === TASK_STATUS.TODO),
      [TASK_STATUS.IN_PROGRESS]: filtered.filter((t) => t.status === TASK_STATUS.IN_PROGRESS),
      [TASK_STATUS.DONE]: filtered.filter((t) => t.status === TASK_STATUS.DONE),
    }
  },

  /**
   * Get all unique tags across all tasks (for filter dropdown).
   */
  getAllTags: () => {
    const tags = new Set()
    for (const t of get().tasks) {
      for (const tag of t.tags || []) tags.add(tag)
    }
    return Array.from(tags).sort()
  },

  /**
   * Get a single task by id.
   */
  getTaskById: (id) => get().tasks.find((t) => t.id === id),
}))
