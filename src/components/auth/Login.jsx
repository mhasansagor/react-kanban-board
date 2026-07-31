// ============================================================
// Login — username-only auth with auto-login for returning users
// ============================================================

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  KanbanSquare,
  User,
  ArrowRight,
  Sun,
  Moon,
  CheckCircle2,
  Users,
  Sparkles,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme'
import { useTaskStore } from '../../stores/taskStore'
import { isValidUsername } from '../../utils/helpers'
import Input from '../common/Input'
import Button from '../common/Button'
import toast from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const { isLoggedIn, username, users, login, error, clearError } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const initForUser = useTaskStore((s) => s.initForUser)

  const [inputUsername, setInputUsername] = useState('')
  const [localError, setLocalError] = useState('')

  // Auto-redirect if already logged in
  useEffect(() => {
    if (isLoggedIn && username) {
      initForUser(username)
      navigate('/', { replace: true })
    }
  }, [isLoggedIn, username, navigate, initForUser])

  const handleSubmit = (e) => {
    e.preventDefault()
    clearError()
    setLocalError('')

    if (!inputUsername.trim()) {
      setLocalError('Please enter a username')
      return
    }

    if (!isValidUsername(inputUsername)) {
      setLocalError('Username must be 2-20 characters (letters, numbers, spaces, _ or -)')
      return
    }

    const isNewUser = !users.some(
      (u) => u.username.toLowerCase() === inputUsername.trim().toLowerCase()
    )

    const result = login(inputUsername)
    if (result.success) {
      initForUser(inputUsername.trim())
      toast.success(isNewUser ? `Welcome, ${inputUsername.trim()}!` : `Welcome back, ${inputUsername.trim()}!`)
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950">
      {/* Theme toggle - top right */}
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 p-2.5 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors z-10"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Left: brand panel */}
      <div className="lg:w-1/2 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-brand-400/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <KanbanSquare size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Kanban</h1>
            <p className="text-sm text-brand-200">Task Manager</p>
          </div>
        </div>

        <div className="relative z-10 my-12 lg:my-0">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
            Organize your work,<br />one card at a time.
          </h2>
          <p className="text-brand-200 text-base lg:text-lg max-w-md">
            A modern, offline-first Kanban board with drag & drop, hourly & daily
            progress updates, and per-user data isolation.
          </p>

          <div className="mt-8 space-y-3 max-w-md">
            {[
              'Drag & drop tasks across workflow stages',
              'Hourly and daily progress tracking',
              'Dark mode, search, filters, and analytics',
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-brand-100">
                <CheckCircle2 size={18} className="text-brand-300 flex-shrink-0" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-brand-200">
          <Sparkles size={12} />
          <span>Works completely offline — your data stays in your browser.</span>
        </div>
      </div>

      {/* Right: form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
              <User size={22} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Sign in to your workspace
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Enter your username. New users will be created automatically.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              icon={User}
              name="username"
              value={inputUsername}
              onChange={(e) => {
                setInputUsername(e.target.value)
                setLocalError('')
                clearError()
              }}
              placeholder="e.g. Hasan"
              autoFocus
              error={localError || error}
              maxLength={20}
            />

            <Button type="submit" size="lg" className="w-full">
              Continue
              <ArrowRight size={16} />
            </Button>
          </form>

          {/* Existing users quick-pick */}
          {users.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                <Users size={12} />
                <span>Quick sign-in</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {users.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setInputUsername(u.username)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-[10px] font-semibold">
                      {u.username.charAt(0).toUpperCase()}
                    </span>
                    {u.username}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
