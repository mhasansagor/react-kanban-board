// ============================================================
// Date & Time Formatting Utilities
// ============================================================

/**
 * Format a date as a readable string: "Jul 31, 2026"
 */
export function formatDate(date) {
  if (!date) return '—'
  const d = new Date(date)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Format a time: "10:30 AM"
 */
export function formatTime(date) {
  if (!date) return '—'
  const d = new Date(date)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

/**
 * Format date + time together: "Jul 31, 2026, 10:30 AM"
 */
export function formatDateTime(date) {
  if (!date) return '—'
  return `${formatDate(date)} · ${formatTime(date)}`
}

/**
 * Format a date in long form for daily updates: "July 31"
 */
export function formatDailyDate(date) {
  if (!date) return ''
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format just the hour label for hourly updates: "10:00 AM"
 */
export function formatHourLabel(date) {
  return formatTime(date)
}

/**
 * Relative time ("2h ago", "just now", "3d ago")
 */
export function formatRelativeTime(date) {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  const diff = Math.floor((now - d) / 1000) // seconds

  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`
  return formatDate(date)
}

/**
 * Returns true if the given date is today.
 */
export function isToday(date) {
  if (!date) return false
  const d = new Date(date)
  const now = new Date()
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  )
}

/**
 * Returns true if the given date is overdue (before today & not done).
 */
export function isOverdue(date) {
  if (!date) return false
  const d = new Date(date)
  const now = new Date()
  // Compare date only (ignore time)
  d.setHours(0, 0, 0, 0)
  now.setHours(0, 0, 0, 0)
  return d < now
}

/**
 * Returns true if due date is within the next 3 days (including today).
 */
export function isNearDeadline(date) {
  if (!date) return false
  const d = new Date(date)
  const now = new Date()
  d.setHours(0, 0, 0, 0)
  now.setHours(0, 0, 0, 0)
  const diffDays = Math.round((d - now) / (1000 * 60 * 60 * 24))
  return diffDays >= 0 && diffDays <= 3
}

/**
 * Calculate the human-readable duration between two timestamps.
 * Returns something like "2h 15m" or "3d 4h 30m"
 */
export function formatDuration(start, end) {
  if (!start || !end) return '—'
  const startDate = new Date(start)
  const endDate = new Date(end)
  if (isNaN(startDate) || isNaN(endDate)) return '—'

  let diffMs = Math.abs(endDate - startDate)
  if (diffMs === 0) return '0m'

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  diffMs -= days * (1000 * 60 * 60 * 24)
  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  diffMs -= hours * (1000 * 60 * 60)
  const minutes = Math.floor(diffMs / (1000 * 60))

  const parts = []
  if (days > 0) parts.push(`${days}d`)
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0) parts.push(`${minutes}m`)
  if (parts.length === 0) return '<1m'
  return parts.join(' ')
}
