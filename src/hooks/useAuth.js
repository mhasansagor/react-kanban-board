// ============================================================
// useAuth — convenience hook around authStore
// ============================================================

import { useAuthStore } from '../stores/authStore'

export function useAuth() {
  const users = useAuthStore((s) => s.users)
  const currentUser = useAuthStore((s) => s.currentUser)
  const error = useAuthStore((s) => s.error)
  const login = useAuthStore((s) => s.login)
  const logout = useAuthStore((s) => s.logout)
  const clearError = useAuthStore((s) => s.clearError)

  return {
    users,
    currentUser,
    error,
    isLoggedIn: !!currentUser,
    username: currentUser?.username || null,
    login,
    logout,
    clearError,
  }
}
