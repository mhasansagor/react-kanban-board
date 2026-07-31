// ============================================================
// App — root component with routing + auth guard + task modals
// ============================================================

import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import Layout from './components/layout/Layout'
import Login from './components/auth/Login'
import DashboardPage from './pages/DashboardPage'
import BoardPage from './pages/BoardPage'

import { useAuth } from './hooks/useAuth'
import { useTasks } from './hooks/useTasks'
import { useSettingsStore } from './stores/settingsStore'

import TaskFormModal from './components/task/TaskFormModal'
import TaskDetailModal from './components/task/TaskDetailModal'
import { TASK_STATUS } from './constants'
import toast from 'react-hot-toast'

// ============================================================
// ProtectedRoute — gate that requires a logged-in user
// ============================================================
function ProtectedRoute({ children }) {
  const { isLoggedIn, username } = useAuth()
  const initForUser = useTasks().initForUser
  const location = useLocation()

  useEffect(() => {
    if (isLoggedIn && username) {
      initForUser(username)
    }
  }, [isLoggedIn, username, initForUser])

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

// ============================================================
// PublicOnlyRoute — redirects logged-in users away from /login
// ============================================================
function PublicOnlyRoute({ children }) {
  const { isLoggedIn } = useAuth()
  if (isLoggedIn) return <Navigate to="/" replace />
  return children
}

// ============================================================
// AppShell — wraps Layout + global task modals so they are
// available from both the dashboard page and the board page.
// ============================================================
function AppShell() {
  const {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    duplicateTask,
    moveTask,
    addProgressUpdate,
    deleteProgressUpdate,
  } = useTasks()

  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [createDefaultStatus, setCreateDefaultStatus] = useState(TASK_STATUS.TODO)
  const [editTask, setEditTask] = useState(null)
  const [detailTask, setDetailTask] = useState(null)

  // Re-derive the live detail task from store so modal stays fresh after updates
  const liveDetailTask = detailTask
    ? tasks.find((t) => t.id === detailTask.id) || detailTask
    : null

  // Global "New Task" action passed into the navbar
  const openCreate = (status = TASK_STATUS.TODO) => {
    setCreateDefaultStatus(status)
    setCreateModalOpen(true)
  }

  // ----- Handlers -----

  const handleCreate = (data) => {
    createTask(data)
    toast.success('Task created successfully')
  }

  const handleUpdate = (data) => {
    if (!editTask) return
    updateTask(editTask.id, data)
    toast.success('Task updated successfully')
    setEditTask(null)
  }

  const handleDelete = (taskId) => {
    deleteTask(taskId)
    toast.success('Task deleted')
  }

  const handleDuplicate = (taskId) => {
    duplicateTask(taskId)
  }

  const handleAddProgress = (taskId, data) => {
    addProgressUpdate(taskId, data)
  }

  const handleDeleteProgress = (taskId, updateId) => {
    deleteProgressUpdate(taskId, updateId)
    toast.success('Update removed')
  }

  const handleMoveTask = (taskId, newStatus) => {
    moveTask(taskId, newStatus)
  }

  const handleEditFromDetail = (task) => {
    setDetailTask(null)
    setEditTask(task)
  }

  return (
    <Layout onCreateTask={() => openCreate(TASK_STATUS.TODO)}>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              onCreateTask={() => openCreate(TASK_STATUS.TODO)}
              onTaskClick={(task) => setDetailTask(task)}
            />
          }
        />
        <Route
          path="/board"
          element={
            <BoardPage
              onCreateTask={(status) => openCreate(status || TASK_STATUS.TODO)}
              onTaskClick={(task) => setDetailTask(task)}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global task modals - shared by dashboard + board */}
      <TaskFormModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreate}
        mode="create"
        defaultStatus={createDefaultStatus}
      />

      <TaskFormModal
        isOpen={!!editTask}
        onClose={() => setEditTask(null)}
        onSubmit={handleUpdate}
        initialTask={editTask}
        mode="edit"
      />

      <TaskDetailModal
        task={liveDetailTask}
        isOpen={!!liveDetailTask}
        onClose={() => setDetailTask(null)}
        onEdit={handleEditFromDetail}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        onAddProgress={handleAddProgress}
        onDeleteProgress={handleDeleteProgress}
        onMoveTask={handleMoveTask}
      />
    </Layout>
  )
}

// ============================================================
// App — top-level router
// ============================================================
export default function App() {
  // Apply the persisted theme on first mount
  const theme = useSettingsStore((s) => s.theme)
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2500,
          className: '!bg-white dark:!bg-slate-800 !text-slate-900 dark:!text-slate-100 !rounded-xl !shadow-lg !border !border-slate-200 dark:!border-slate-700',
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
