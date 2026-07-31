// ============================================================
// Dashboard Store — derived analytics computed from task store
// ============================================================

import { create } from 'zustand'
import { computeDashboardStats } from '../utils/calculate'

export const useDashboardStore = create((set) => ({
  stats: null,

  /**
   * Recompute the dashboard stats from the given tasks.
   * Called whenever the task list changes.
   */
  refresh: (tasks) => {
    set({ stats: computeDashboardStats(tasks) })
  },

  clear: () => set({ stats: null }),
}))
