// ============================================================
// Seed / Sample Data
// ============================================================

import { TASK_STATUS, TASK_PRIORITY, UPDATE_TYPE } from '../constants'
import { generateId } from '../utils/helpers'

/**
 * Generate a set of sample tasks for first-time users to see the app populated.
 * @param {string} username
 */
export function createSampleTasks(username) {
  const now = Date.now()
  const hour = 60 * 60 * 1000
  const day = 24 * hour

  return [
    {
      id: generateId(),
      title: 'Set up project repository',
      description:
        'Initialize the Vite + React 19 project, install all dependencies, and configure Tailwind CSS with dark mode support.',
      priority: TASK_PRIORITY.HIGH,
      status: TASK_STATUS.DONE,
      assignedUser: username,
      createdAt: new Date(now - 3 * day).toISOString(),
      updatedAt: new Date(now - 2 * day).toISOString(),
      dueDate: new Date(now - 2 * day).toISOString(),
      completedAt: new Date(now - 2 * day).toISOString(),
      tags: ['setup', 'frontend'],
      progressUpdates: [
        {
          id: generateId(),
          type: UPDATE_TYPE.DAILY,
          title: 'Completed initial setup',
          description: 'Project bootstrapped with Vite, Tailwind configured, folder structure in place.',
          createdAt: new Date(now - 2 * day).toISOString(),
        },
      ],
    },
    {
      id: generateId(),
      title: 'Design authentication flow',
      description:
        'Build login page, store users in localStorage, support auto-login on refresh, and add logout. Usernames must be unique.',
      priority: TASK_PRIORITY.HIGH,
      status: TASK_STATUS.IN_PROGRESS,
      assignedUser: username,
      createdAt: new Date(now - 2 * day).toISOString(),
      updatedAt: new Date(now - 2 * hour).toISOString(),
      dueDate: new Date(now + 1 * day).toISOString(),
      completedAt: null,
      tags: ['auth', 'frontend'],
      progressUpdates: [
        {
          id: generateId(),
          type: UPDATE_TYPE.HOURLY,
          title: '10:00 AM — Built login form',
          description: 'Created the username input, validation, and submit handler.',
          createdAt: new Date(now - 5 * hour).toISOString(),
        },
        {
          id: generateId(),
          type: UPDATE_TYPE.HOURLY,
          title: '11:30 AM — Added localStorage persistence',
          description: 'Users are saved to kanban_users, current user tracked in kanban_current_user.',
          createdAt: new Date(now - 3 * hour).toISOString(),
        },
        {
          id: generateId(),
          type: UPDATE_TYPE.DAILY,
          title: 'Authentication flow working',
          description: 'Login, logout, auto-login all functional. Ready for review.',
          createdAt: new Date(now - 2 * hour).toISOString(),
        },
      ],
    },
    {
      id: generateId(),
      title: 'Build Kanban board with drag & drop',
      description:
        'Implement three columns (To Do / In Progress / Done) using @dnd-kit. Tasks should be draggable between columns.',
      priority: TASK_PRIORITY.CRITICAL,
      status: TASK_STATUS.IN_PROGRESS,
      assignedUser: username,
      createdAt: new Date(now - 1 * day).toISOString(),
      updatedAt: new Date(now - 1 * hour).toISOString(),
      dueDate: new Date(now + 2 * day).toISOString(),
      completedAt: null,
      tags: ['board', 'dnd'],
      progressUpdates: [
        {
          id: generateId(),
          type: UPDATE_TYPE.HOURLY,
          title: '2:00 PM — Installed @dnd-kit packages',
          description: 'Added core, sortable, and utilities packages.',
          createdAt: new Date(now - 4 * hour).toISOString(),
        },
      ],
    },
    {
      id: generateId(),
      title: 'Create dashboard analytics page',
      description:
        'Stat cards for total/todo/in-progress/done tasks, hourly & daily update counts, completion rate progress bar, recent activity feed.',
      priority: TASK_PRIORITY.MEDIUM,
      status: TASK_STATUS.TODO,
      assignedUser: username,
      createdAt: new Date(now - 12 * hour).toISOString(),
      updatedAt: new Date(now - 12 * hour).toISOString(),
      dueDate: new Date(now + 4 * day).toISOString(),
      completedAt: null,
      tags: ['dashboard', 'analytics'],
      progressUpdates: [],
    },
    {
      id: generateId(),
      title: 'Add dark / light theme toggle',
      description: 'Theme toggle in navbar, persisted to localStorage. Tailwind dark mode via class strategy.',
      priority: TASK_PRIORITY.LOW,
      status: TASK_STATUS.TODO,
      assignedUser: username,
      createdAt: new Date(now - 6 * hour).toISOString(),
      updatedAt: new Date(now - 6 * hour).toISOString(),
      dueDate: new Date(now + 5 * day).toISOString(),
      completedAt: null,
      tags: ['theme', 'ui'],
      progressUpdates: [],
    },
    {
      id: generateId(),
      title: 'Implement search, filter, and sort',
      description: 'Search by title/description, filter by status/priority/tag, sort by date/priority/due date/updated.',
      priority: TASK_PRIORITY.MEDIUM,
      status: TASK_STATUS.TODO,
      assignedUser: username,
      createdAt: new Date(now - 4 * hour).toISOString(),
      updatedAt: new Date(now - 4 * hour).toISOString(),
      dueDate: new Date(now + 3 * day).toISOString(),
      completedAt: null,
      tags: ['search', 'filter'],
      progressUpdates: [],
    },
  ]
}
