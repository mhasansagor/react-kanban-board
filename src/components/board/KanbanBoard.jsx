// ============================================================
// KanbanBoard — three-column board with drag & drop
// ============================================================

import { useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import Column from './Column'
import TaskCard from './TaskCard'
import { STATUS_COLUMNS, TASK_STATUS } from '../../constants'
import { useTasks } from '../../hooks/useTasks'
import toast from 'react-hot-toast'

export default function KanbanBoard({ onTaskClick, onAddTask }) {
  const { tasksByColumn, moveTask } = useTasks()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = useCallback(
    (event) => {
      const { active, over } = event
      if (!over) return

      const activeId = active.id
      // over.id can be a column id (empty drop zone) or a task id
      const overId = over.id

      // Find the source column of the dragged task
      let sourceStatus = null
      let targetStatus = null

      for (const col of STATUS_COLUMNS) {
        if (tasksByColumn[col.id]?.some((t) => t.id === activeId)) {
          sourceStatus = col.id
        }
        if (col.id === overId) {
          targetStatus = col.id
        }
      }

      // If dropped over a task, find which column that task is in
      if (!targetStatus) {
        for (const col of STATUS_COLUMNS) {
          if (tasksByColumn[col.id]?.some((t) => t.id === overId)) {
            targetStatus = col.id
            break
          }
        }
      }

      if (!targetStatus || !sourceStatus) return
      if (sourceStatus === targetStatus) return // No move

      moveTask(activeId, targetStatus)

      const targetCol = STATUS_COLUMNS.find((c) => c.id === targetStatus)
      if (targetCol.id === TASK_STATUS.DONE) {
        toast.success('Task marked as done!')
      } else {
        toast.success(`Moved to ${targetCol.title}`)
      }
    },
    [tasksByColumn, moveTask]
  )

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 min-h-[calc(100vh-12rem)]">
        {STATUS_COLUMNS.map((col) => (
          <Column
            key={col.id}
            column={col}
            tasks={tasksByColumn[col.id] || []}
            onTaskClick={onTaskClick}
            onAddTask={(status) => onAddTask?.(status)}
          />
        ))}
      </div>

      {/* Drag overlay - shows the card being dragged */}
      <DragOverlay>
        {/* This will be populated by dnd-kit when dragging */}
        {null}
      </DragOverlay>
    </DndContext>
  )
}
