// ============================================================
// useTheme — convenience hook around settingsStore
// ============================================================

import { useSettingsStore } from '../stores/settingsStore'

export function useTheme() {
  const theme = useSettingsStore((s) => s.theme)
  const toggleTheme = useSettingsStore((s) => s.toggleTheme)
  const setTheme = useSettingsStore((s) => s.setTheme)
  const sidebarCollapsed = useSettingsStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useSettingsStore((s) => s.toggleSidebar)
  const setSidebarCollapsed = useSettingsStore((s) => s.setSidebarCollapsed)

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
    setTheme,
    sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
  }
}
