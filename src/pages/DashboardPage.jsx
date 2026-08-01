// ============================================================
// DashboardPage — main dashboard with all analytics
// ============================================================

import { useEffect, useMemo, useState } from "react";
import {
  CheckSquare,
  CircleDot,
  Clock,
  CalendarDays,
  ListTodo,
  AlertTriangle,
  Activity,
  TrendingUp,
  Plus,
  Sparkles,
  Layers,
  Timer,
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import DashboardCard from "../components/dashboard/DashboardCard";
import CompletionRate from "../components/dashboard/CompletionRate";
import RecentActivity from "../components/dashboard/RecentActivity";
import UpcomingTasks from "../components/dashboard/UpcomingTasks";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";
import { useDashboardStore } from "../stores/dashboardStore";
import { computeDashboardStats } from "../utils/calculate";
import { TASK_STATUS, PRIORITY_OPTIONS } from "../constants";
import { cn, truncate } from "../utils/helpers";
import { formatDate, formatRelativeTime } from "../utils/format";

export default function DashboardPage({ onTaskClick, onCreateTask }) {
  const { username } = useAuth();
  const { tasks } = useTasks();
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Compute stats whenever tasks change
  const stats = useMemo(() => computeDashboardStats(tasks), [tasks]);

  // Sync to dashboard store for any external consumers
  useEffect(() => {
    useDashboardStore.getState().refresh(tasks);
  }, [tasks]);

  const handleTaskClickFromActivity = (taskRef) => {
    const task = tasks.find((t) => t.id === taskRef.id);
    if (task) onTaskClick?.(task);
  };

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white p-6 lg:p-8">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="relative z-10 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={16} className="text-brand-200" />
              <span className="text-xs font-medium uppercase tracking-wider text-brand-200">
                Welcome back
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold">
              Hello, {username}!
            </h1>
            <p className="text-brand-100 mt-1.5 text-sm lg:text-base">
              You have{" "}
              <span className="font-semibold text-white">
                {stats.inProgress}
              </span>{" "}
              task
              {stats.inProgress !== 1 ? "s" : ""} in progress and{" "}
              <span className="font-semibold text-white">{stats.todo}</span> to
              start.
            </p>
          </div>
          <Button
            onClick={onCreateTask}
            className="bg-white text-black hover:text-white hover:bg-brand-50"
            size="lg"
            variant="none"
          >
            <Plus size={18} />
            New Task
          </Button>
        </div>
      </div>

      {/* Stats grid - row 1: task counts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Layers}
          label="Total Tasks"
          value={stats.total}
          sublabel={`${stats.tasksCreatedToday} created today`}
          color="brand"
        />
        <StatCard
          icon={ListTodo}
          label="To Do"
          value={stats.todo}
          sublabel="Waiting to start"
          color="slate"
        />
        <StatCard
          icon={CircleDot}
          label="In Progress"
          value={stats.inProgress}
          sublabel="Being worked on"
          color="amber"
        />
        <StatCard
          icon={CheckSquare}
          label="Done"
          value={stats.done}
          sublabel={`${stats.tasksCompletedToday} done today`}
          color="emerald"
        />
      </div>

      {/* Stats grid - row 2: updates + completion */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Clock}
          label="Hourly Updates"
          value={stats.totalHourlyUpdates}
          sublabel={`${stats.todayHourlyUpdates} today`}
          color="amber"
        />
        <StatCard
          icon={CalendarDays}
          label="Daily Updates"
          value={stats.totalDailyUpdates}
          sublabel={`${stats.todayDailyUpdates} today`}
          color="purple"
        />
        <StatCard
          icon={Activity}
          label="Updates / Task"
          value={stats.avgUpdatesPerTask}
          sublabel="Average activity"
          color="blue"
        />
        <StatCard
          icon={Timer}
          label="Updated Today"
          value={stats.tasksUpdatedToday}
          sublabel="Tasks touched today"
          color="emerald"
        />
      </div>

      {/* Completion + Alerts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Completion rate */}
        <DashboardCard title="Completion Rate" description="Overall progress">
          <CompletionRate
            value={stats.completionRate}
            total={stats.total}
            done={stats.done}
          />
        </DashboardCard>

        {/* Overdue */}
        <DashboardCard
          title="Overdue Tasks"
          description={`${stats.overdueTasks.length} task${stats.overdueTasks.length !== 1 ? "s" : ""} past due date`}
        >
          {stats.overdueTasks.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="All good!"
              description="No overdue tasks. Keep it up!"
            />
          ) : (
            <div className="space-y-2">
              {stats.overdueTasks.slice(0, 5).map((task) => (
                <button
                  key={task.id}
                  onClick={() => onTaskClick?.(task)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left group"
                >
                  <AlertTriangle
                    size={16}
                    className="text-red-500 flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {truncate(task.title, 35)}
                    </p>
                    <p className="text-xs text-red-600 dark:text-red-400">
                      Due {formatDate(task.dueDate)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </DashboardCard>

        {/* Near deadline */}
        <DashboardCard
          title="Near Deadline"
          description={`${stats.nearDeadlineTasks.length} task${stats.nearDeadlineTasks.length !== 1 ? "s" : ""} due in ≤3 days`}
        >
          {stats.nearDeadlineTasks.length === 0 ? (
            <EmptyState
              icon={TrendingUp}
              title="No upcoming deadlines"
              description="Nothing due in the next 3 days."
            />
          ) : (
            <UpcomingTasks
              tasks={stats.nearDeadlineTasks}
              onTaskClick={onTaskClick}
              emptyMessage="No upcoming deadlines"
            />
          )}
        </DashboardCard>
      </div>

      {/* Activity + Upcoming + Recent Completed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent activity */}
        <DashboardCard
          title="Recent Activity"
          description="Last 10 events"
          className="lg:col-span-2"
        >
          <RecentActivity
            activities={stats.recentActivity}
            onTaskClick={handleTaskClickFromActivity}
          />
        </DashboardCard>

        {/* Upcoming due */}
        <DashboardCard
          title="Upcoming Due Tasks"
          description="Next 5 tasks due"
        >
          <UpcomingTasks tasks={stats.upcomingDue} onTaskClick={onTaskClick} />
        </DashboardCard>
      </div>

      {/* Recent completed + Recent updated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DashboardCard
          title="Recently Completed"
          description="Last 5 finished tasks"
        >
          {stats.recentCompleted.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No completed tasks yet"
              description="Tasks you finish will show up here."
            />
          ) : (
            <div className="space-y-2">
              {stats.recentCompleted.map((task) => (
                <button
                  key={task.id}
                  onClick={() => onTaskClick?.(task)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center flex-shrink-0">
                    <CheckSquare
                      size={14}
                      className="text-emerald-600 dark:text-emerald-400"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {truncate(task.title, 40)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Completed {formatRelativeTime(task.completedAt)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </DashboardCard>

        <DashboardCard
          title="Recently Updated"
          description="Last 5 touched tasks"
        >
          {stats.recentUpdated.length === 0 ? (
            <EmptyState
              icon={Activity}
              title="No tasks yet"
              description="Tasks you create or update will show up here."
            />
          ) : (
            <div className="space-y-2">
              {stats.recentUpdated.map((task) => {
                const priority = PRIORITY_OPTIONS.find(
                  (p) => p.value === task.priority,
                );
                return (
                  <button
                    key={task.id}
                    onClick={() => onTaskClick?.(task)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                  >
                    <div
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0",
                        task.status === TASK_STATUS.DONE
                          ? "bg-emerald-100 dark:bg-emerald-900/40"
                          : task.status === TASK_STATUS.IN_PROGRESS
                            ? "bg-amber-100 dark:bg-amber-900/40"
                            : "bg-slate-100 dark:bg-slate-800",
                      )}
                    >
                      <Activity
                        size={14}
                        className={cn(
                          task.status === TASK_STATUS.DONE
                            ? "text-emerald-600 dark:text-emerald-400"
                            : task.status === TASK_STATUS.IN_PROGRESS
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-slate-500",
                        )}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {truncate(task.title, 40)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Updated {formatRelativeTime(task.updatedAt)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </DashboardCard>
      </div>
    </div>
  );
}
