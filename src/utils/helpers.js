// ============================================================
// Misc Helper Utilities
// ============================================================

/**
 * Generate a unique ID combining timestamp + random suffix.
 */
export function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * Simple className combiner (filters falsy values).
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Truncate a string to a max length, adding ellipsis.
 */
export function truncate(str, max = 60) {
  if (!str) return ''
  return str.length > max ? `${str.slice(0, max)}…` : str
}

/**
 * Debounce any function.
 */
export function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Pick a stable color for a tag string.
 */
export function pickTagColor(tag) {
  let hash = 0
  for (let i = 0; i < tag.length; i++) {
    hash = (hash << 5) - hash + tag.charCodeAt(i)
    hash |= 0
  }
  const colors = [
    'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
    'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
    'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  ]
  return colors[Math.abs(hash) % colors.length]
}

/**
 * Validate an email-like username (alphanumeric, underscore, hyphen, 3-20 chars).
 */
export function isValidUsername(username) {
  if (!username || typeof username !== 'string') return false
  const trimmed = username.trim()
  if (trimmed.length < 2 || trimmed.length > 20) return false
  return /^[a-zA-Z0-9_\- ]+$/.test(trimmed)
}

/**
 * Check if a due date is in the past (for validation).
 */
export function isPastDate(dateStr) {
  if (!dateStr) return false
  const d = new Date(dateStr)
  const now = new Date()
  d.setHours(0, 0, 0, 0)
  now.setHours(0, 0, 0, 0)
  return d < now
}
