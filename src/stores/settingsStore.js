// ============================================================
// Settings Store — theme + UI preferences
// ============================================================

import { create } from 'zustand'
import { STORAGE_KEYS } from '../constants'
import { saveToStorage, loadFromStorage } from '../utils/storage'

function applyTheme(theme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

// Apply the persisted theme on module load so the page doesn't flash
const initialTheme = loadFromStorage(STORAGE_KEYS.SETTINGS, { theme: 'light' }).theme || 'light'
if (typeof window !== 'undefined') {
  // Defer to next tick to ensure DOM is ready
  setTimeout(() => applyTheme(initialTheme), 0)
}

export const useSettingsStore = create((set, get) => ({
  theme: initialTheme,
  sidebarCollapsed: false,

  /**
   * Toggle between light and dark themes.
   */
  toggleTheme: () => {
    const next = get().theme === 'light' ? 'dark' : 'light'
    applyTheme(next)
    saveToStorage(STORAGE_KEYS.SETTINGS, { theme: next })
    set({ theme: next })
  },

  /**
   * Set a specific theme.
   */
  setTheme: (theme) => {
    applyTheme(theme)
    saveToStorage(STORAGE_KEYS.SETTINGS, { theme })
    set({ theme })
  },

  /**
   * Toggle the sidebar collapse state (mobile / desktop).
   */
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  setSidebarCollapsed: (val) => set({ sidebarCollapsed: val }),
}))
