import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for the Kanban Task Manager
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
})
