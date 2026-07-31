// ============================================================
// Auth Store — manages users and current session
// ============================================================

import { create } from 'zustand'
import { STORAGE_KEYS } from '../constants'
import { saveToStorage, loadFromStorage, removeFromStorage } from '../utils/storage'
import { isValidUsername } from '../utils/helpers'

export const useAuthStore = create((set, get) => ({
  // ----- State -----
  users: loadFromStorage(STORAGE_KEYS.USERS, []),
  currentUser: loadFromStorage(STORAGE_KEYS.CURRENT_USER, null),
  error: null,
  loading: false,

  // ----- Actions -----

  /**
   * Register a new user with the given username and log them in.
   * Username must be unique and valid.
   */
  login: (username) => {
    const trimmed = (username || '').trim()

    if (!isValidUsername(trimmed)) {
      set({ error: 'Username must be 2-20 characters (letters, numbers, spaces, _ or -).' })
      return { success: false, error: 'Invalid username' }
    }

    const state = get()
    const exists = state.users.find(
      (u) => u.username.toLowerCase() === trimmed.toLowerCase()
    )

    let users
    if (exists) {
      // Returning user — just log them in
      users = state.users
    } else {
      // New user — register them
      const newUser = {
        id: `user-${Date.now()}`,
        username: trimmed,
        createdAt: new Date().toISOString(),
      }
      users = [...state.users, newUser]
      saveToStorage(STORAGE_KEYS.USERS, users)
    }

    const currentUser = { username: trimmed }
    saveToStorage(STORAGE_KEYS.CURRENT_USER, currentUser)

    set({ users, currentUser, error: null })
    return { success: true }
  },

  /**
   * Log out the current user (does not delete the account).
   */
  logout: () => {
    removeFromStorage(STORAGE_KEYS.CURRENT_USER)
    set({ currentUser: null, error: null })
  },

  /**
   * Clear any auth error.
   */
  clearError: () => set({ error: null }),

  /**
   * Returns true if a user is currently logged in.
   */
  isAuthenticated: () => !!get().currentUser,
}))
