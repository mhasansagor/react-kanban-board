# Kanban Task Manager

A modern, offline-first Kanban board application built with React 19, Vite, and Tailwind CSS. Features drag & drop task management, hourly/daily progress tracking, per-user data isolation, and a comprehensive analytics dashboard.

## Features

- **Kanban Board** — Three-column board (To Do / In Progress / Done) with drag & drop via `@dnd-kit`
- **Dashboard Analytics** — Task counts, completion rate, overdue tracking, recent activity feed, and more
- **Progress Tracking** — Hourly and daily progress updates per task with a grouped timeline view
- **Search & Filters** — Search by title/description, filter by status/priority/tags, sort by multiple criteria
- **Dark Mode** — Full dark/light theme toggle persisted to localStorage
- **Offline-First** — All data stored in localStorage, no backend required
- **Multi-User** — Username-based authentication with per-user data isolation
- **Responsive Design** — Mobile-friendly with collapsible sidebar

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **Vite 5** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **Zustand** | State management |
| **@dnd-kit** | Drag & drop |
| **React Router v6** | Client-side routing |
| **Lucide React** | Icon library |
| **react-hot-toast** | Toast notifications |

## Project Structure

```
kanban/
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── .gitignore
├── README.md
└── src/
    ├── main.jsx                  # Application entry point
    ├── App.jsx                   # Root component with routing
    ├── components/
    │   ├── auth/                 # Authentication components
    │   │   └── Login.jsx
    │   ├── board/                # Kanban board components
    │   │   ├── KanbanBoard.jsx
    │   │   ├── Column.jsx
    │   │   └── TaskCard.jsx
    │   ├── common/               # Reusable UI components
    │   │   ├── Badge.jsx
    │   │   ├── Button.jsx
    │   │   ├── Card.jsx
    │   │   ├── ConfirmDialog.jsx
    │   │   ├── EmptyState.jsx
    │   │   ├── FilterPanel.jsx
    │   │   ├── Input.jsx
    │   │   ├── LoadingSkeleton.jsx
    │   │   ├── Modal.jsx
    │   │   ├── SearchBar.jsx
    │   │   ├── Select.jsx
    │   │   └── Textarea.jsx
    │   ├── dashboard/            # Dashboard components
    │   │   ├── CompletionRate.jsx
    │   │   ├── DashboardCard.jsx
    │   │   ├── RecentActivity.jsx
    │   │   ├── StatCard.jsx
    │   │   └── UpcomingTasks.jsx
    │   ├── layout/               # Layout components
    │   │   ├── Layout.jsx
    │   │   ├── Navbar.jsx
    │   │   └── Sidebar.jsx
    │   └── task/                 # Task detail components
    │       ├── ProgressTimeline.jsx
    │       ├── ProgressUpdateModal.jsx
    │       ├── TaskDetailModal.jsx
    │       └── TaskFormModal.jsx
    ├── pages/                    # Page-level components
    │   ├── BoardPage.jsx
    │   └── DashboardPage.jsx
    ├── stores/                   # Zustand state stores
    │   ├── authStore.js
    │   ├── dashboardStore.js
    │   ├── settingsStore.js
    │   └── taskStore.js
    ├── hooks/                    # Custom React hooks
    │   ├── useAuth.js
    │   ├── useLocalStorage.js
    │   ├── useTasks.js
    │   └── useTheme.js
    ├── utils/                    # Utility functions
    │   ├── calculate.js          # Analytics & filtering logic
    │   ├── format.js             # Date/time formatting
    │   ├── helpers.js            # General helpers (cn, generateId, etc.)
    │   └── storage.js            # localStorage abstraction
    ├── constants/                # Application constants
    │   └── index.js
    ├── data/                     # Sample/seed data
    │   └── index.js
    ├── styles/                   # Global styles
    │   └── index.css
    └── assets/                   # Static assets
        └── kanban.svg
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd kanban

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. **Sign In** — Enter any username to create or access your workspace
2. **Dashboard** — View task statistics, completion rate, overdue tasks, and recent activity
3. **Kanban Board** — Drag tasks between columns or use the status dropdown in task details
4. **Create Tasks** — Click "New Task" to add tasks with title, description, priority, due date, and tags
5. **Track Progress** — Open a task and add hourly or daily progress updates
6. **Search & Filter** — Use the search bar and filter panel on the board page

## Data Persistence

All data is stored in the browser's localStorage under the following keys:
- `kanban_users` — Registered users
- `kanban_current_user` — Active session
- `kanban_tasks` — Per-user task data
- `kanban_settings` — Theme preferences

No data is sent to any server. Everything works completely offline.