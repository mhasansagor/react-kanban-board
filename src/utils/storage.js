// ============================================================
// LocalStorage Helpers
// ============================================================

/**
 * Save data to localStorage with JSON serialization.
 * @param {string} key - Storage key
 * @param {any} value - Value to store (will be JSON-stringified)
 */
export function saveToStorage(key, value) {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.error(`Error saving to localStorage [${key}]:`, error)
    return false
  }
}

/**
 * Load and parse data from localStorage.
 * @param {string} key - Storage key
 * @param {any} defaultValue - Fallback value if key is missing / parse fails
 */
export function loadFromStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return defaultValue
    return JSON.parse(item)
  } catch (error) {
    console.error(`Error loading from localStorage [${key}]:`, error)
    return defaultValue
  }
}

/**
 * Remove a single key from localStorage.
 */
export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing from localStorage [${key}]:`, error)
    return false
  }
}

/**
 * Load all tasks for a specific user, isolated by username.
 */
export function loadUserTasks(username) {
  const allTasks = loadFromStorage('kanban_tasks', {})
  return allTasks[username] || []
}

/**
 * Save tasks for a specific user, isolated by username.
 */
export function saveUserTasks(username, tasks) {
  const allTasks = loadFromStorage('kanban_tasks', {})
  allTasks[username] = tasks
  saveToStorage('kanban_tasks', allTasks)
}
