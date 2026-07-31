// ============================================================
// Application Constants
// ============================================================

// Task statuses and their visual config
export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done',
}

export const STATUS_COLUMNS = [
  {
    id: TASK_STATUS.TODO,
    title: 'To Do',
    color: 'slate',
    accent: 'bg-slate-500',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    dot: 'bg-slate-400',
  },
  {
    id: TASK_STATUS.IN_PROGRESS,
    title: 'In Progress',
    color: 'amber',
    accent: 'bg-amber-500',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  {
    id: TASK_STATUS.DONE,
    title: 'Done',
    color: 'emerald',
    accent: 'bg-emerald-500',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    dot: 'bg-emerald-500',
  },
]

// Task priorities with visual config
export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
}

export const PRIORITY_OPTIONS = [
  {
    value: TASK_PRIORITY.LOW,
    label: 'Low',
    color: 'blue',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    dot: 'bg-blue-500',
  },
  {
    value: TASK_PRIORITY.MEDIUM,
    label: 'Medium',
    color: 'slate',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    dot: 'bg-slate-500',
  },
  {
    value: TASK_PRIORITY.HIGH,
    label: 'High',
    color: 'orange',
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    dot: 'bg-orange-500',
  },
  {
    value: TASK_PRIORITY.CRITICAL,
    label: 'Critical',
    color: 'red',
    badge: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    dot: 'bg-red-500',
  },
]

// Progress update types
export const UPDATE_TYPE = {
  HOURLY: 'hourly',
  DAILY: 'daily',
}

// Sort options
export const SORT_OPTIONS = [
  { value: 'createdAt_desc', label: 'Newest First' },
  { value: 'createdAt_asc', label: 'Oldest First' },
  { value: 'priority_desc', label: 'Priority: High to Low' },
  { value: 'priority_asc', label: 'Priority: Low to High' },
  { value: 'dueDate_asc', label: 'Due Date: Soonest' },
  { value: 'updatedAt_desc', label: 'Recently Updated' },
]

// LocalStorage keys
export const STORAGE_KEYS = {
  USERS: 'kanban_users',
  CURRENT_USER: 'kanban_current_user',
  TASKS: 'kanban_tasks',
  SETTINGS: 'kanban_settings',
}

// Priority order (for sorting)
export const PRIORITY_ORDER = {
  [TASK_PRIORITY.CRITICAL]: 4,
  [TASK_PRIORITY.HIGH]: 3,
  [TASK_PRIORITY.MEDIUM]: 2,
  [TASK_PRIORITY.LOW]: 1,
}

// Routes
export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  BOARD: '/board',
}

// Sidebar navigation
export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: ROUTES.DASHBOARD, icon: 'LayoutDashboard' },
  { id: 'board', label: 'Kanban Board', path: ROUTES.BOARD, icon: 'KanbanSquare' },
]

// Default tags color palette
export const TAG_COLORS = [
  'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
]
