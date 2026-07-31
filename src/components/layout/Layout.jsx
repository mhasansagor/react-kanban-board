// ============================================================
// Layout — main shell with sidebar + navbar + content area
// ============================================================

import { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ onCreateTask, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content - offset by sidebar width on lg+ */}
      <div className="lg:ml-64">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          onCreateTask={onCreateTask}
        />
        <main className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">{children}</main>
      </div>
    </div>
  )
}
