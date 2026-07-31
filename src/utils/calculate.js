// ============================================================
// Task & Analytics Calculation Utilities
// ============================================================

import { TASK_STATUS, PRIORITY_ORDER, UPDATE_TYPE } from '../constants'
import { isToday, isOverdue, isNearDeadline } from './format'

/**
 * Filter tasks by search query (title + description).
 */
export function searchTasks(tasks, query) {
  if (!query || !query.trim()) return tasks
  const q = query.trim().toLowerCase()
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      (t.description && t.description.toLowerCase().includes(q))
  )
}

/**
 * Filter tasks by status / priority / tags.
 * Each filter can be 'all' or a specific value.
 */
export function filterTasks(tasks, { status = 'all', priority = 'all', tag = 'all' } = {}) {
  return tasks.filter((t) => {
    if (status !== 'all' && t.status !== status) return false
    if (priority !== 'all' && t.priority !== priority) return false
    if (tag !== 'all' && !(t.tags || []).includes(tag)) return false
    return true
  })
}

/**
 * Sort tasks based on a sort key string like "createdAt_desc".
 */
export function sortTasks(tasks, sortKey = 'createdAt_desc') {
  const [field, direction] = sortKey.split('_')
  const dir = direction === 'asc' ? 1 : -1
  const sorted = [...tasks]
  sorted.sort((a, b) => {
    if (field === 'priority') {
      const pa = PRIORITY_ORDER[a.priority] || 0
      const pb = PRIORITY_ORDER[b.priority] || 0
      return (pa - pb) * dir
    }
    if (field === 'dueDate') {
      // Tasks with no due date go to the end regardless of direction
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return (new Date(a.dueDate) - new Date(b.dueDate)) * dir
    }
    // Default: timestamp comparison
    const av = a[field] ? new Date(a[field]).getTime() : 0
    const bv = b[field] ? new Date(b[field]).getTime() : 0
    return (av - bv) * dir
  })
  return sorted
}

/**
 * Group progress updates by day for the timeline view.
 * Returns an array of { date, updates: [...] }.
 */
export function groupUpdates(updates) {
  if (!updates || updates.length === 0) return []
  const groups = {}
  for (const u of updates) {
    const d = new Date(u.createdAt)
    const key = d.toDateString()
    if (!groups[key]) groups[key] = { date: u.createdAt, updates: [] }
    groups[key].updates.push(u)
  }
  // Convert to array, sort newest group first, updates newest first within group
  return Object.values(groups)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((g) => ({
      ...g,
      updates: g.updates.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    }))
}

/**
 * Calculate the percentage of done tasks.
 */
export function calculateProgress(tasks) {
  if (!tasks || tasks.length === 0) return 0
  const done = tasks.filter((t) => t.status === TASK_STATUS.DONE).length
  return Math.round((done / tasks.length) * 100)
}

/**
 * Count hourly updates for a given task list (optionally filtered to today).
 */
export function countHourlyUpdates(tasks, onlyToday = false) {
  let count = 0
  for (const t of tasks) {
    for (const u of t.progressUpdates || []) {
      if (u.type !== UPDATE_TYPE.HOURLY) continue
      if (onlyToday && !isToday(u.createdAt)) continue
      count += 1
    }
  }
  return count
}

/**
 * Count daily updates for a given task list (optionally filtered to today).
 */
export function countDailyUpdates(tasks, onlyToday = false) {
  let count = 0
  for (const t of tasks) {
    for (const u of t.progressUpdates || []) {
      if (u.type !== UPDATE_TYPE.DAILY) continue
      if (onlyToday && !isToday(u.createdAt)) continue
      count += 1
    }
  }
  return count
}

/**
 * Build the full dashboard analytics object from a task list.
 */
export function computeDashboardStats(tasks) {
  const total = tasks.length
  const todo = tasks.filter((t) => t.status === TASK_STATUS.TODO).length
  const inProgress = tasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS).length
  const done = tasks.filter((t) => t.status === TASK_STATUS.DONE).length

  const completionRate = calculateProgress(tasks)

  const totalHourlyUpdates = countHourlyUpdates(tasks, false)
  const todayHourlyUpdates = countHourlyUpdates(tasks, true)
  const totalDailyUpdates = countDailyUpdates(tasks, false)
  const todayDailyUpdates = countDailyUpdates(tasks, true)

  const tasksCreatedToday = tasks.filter((t) => isToday(t.createdAt)).length
  const tasksCompletedToday = tasks.filter((t) => t.completedAt && isToday(t.completedAt)).length
  const tasksUpdatedToday = tasks.filter((t) => isToday(t.updatedAt)).length

  const overdueTasks = tasks.filter(
    (t) => t.status !== TASK_STATUS.DONE && t.dueDate && isOverdue(t.dueDate)
  )
  const nearDeadlineTasks = tasks.filter(
    (t) => t.status !== TASK_STATUS.DONE && t.dueDate && isNearDeadline(t.dueDate)
  )

  const avgUpdatesPerTask =
    total > 0
      ? ((totalHourlyUpdates + totalDailyUpdates) / total).toFixed(1)
      : '0.0'

  // Recent activity feed - flatten updates + task events, sorted by time
  const recentActivity = []
  for (const t of tasks) {
    recentActivity.push({
      type: 'task_created',
      taskId: t.id,
      taskTitle: t.title,
      timestamp: t.createdAt,
    })
    if (t.completedAt) {
      recentActivity.push({
        type: 'task_completed',
        taskId: t.id,
        taskTitle: t.title,
        timestamp: t.completedAt,
      })
    }
    if (t.updatedAt && t.updatedAt !== t.createdAt) {
      recentActivity.push({
        type: 'task_updated',
        taskId: t.id,
        taskTitle: t.title,
        timestamp: t.updatedAt,
      })
    }
    for (const u of t.progressUpdates || []) {
      recentActivity.push({
        type: u.type === UPDATE_TYPE.HOURLY ? 'hourly_update' : 'daily_update',
        taskId: t.id,
        taskTitle: t.title,
        updateTitle: u.title,
        timestamp: u.createdAt,
      })
    }
  }
  recentActivity.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

  // Recent completed tasks (last 5)
  const recentCompleted = tasks
    .filter((t) => t.status === TASK_STATUS.DONE && t.completedAt)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    .slice(0, 5)

  // Recent updated tasks (last 5)
  const recentUpdated = [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)

  // Upcoming due tasks (not done, has due date, sorted by soonest)
  const upcomingDue = tasks
    .filter((t) => t.status !== TASK_STATUS.DONE && t.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  return {
    total,
    todo,
    inProgress,
    done,
    completionRate,
    totalHourlyUpdates,
    todayHourlyUpdates,
    totalDailyUpdates,
    todayDailyUpdates,
    tasksCreatedToday,
    tasksCompletedToday,
    tasksUpdatedToday,
    overdueTasks,
    nearDeadlineTasks,
    avgUpdatesPerTask,
    recentActivity: recentActivity.slice(0, 10),
    recentCompleted,
    recentUpdated,
    upcomingDue,
  }
}
