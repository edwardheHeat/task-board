import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Column as ColumnType, Task, Status } from '../types'
import { TaskCard } from './TaskCard'

interface Props {
  column: ColumnType
  tasks: Task[]
  onAddTask: (status: Status) => void
  onDelete: (taskId: string) => void
  onClick: (task: Task) => void
}

const columnColors: Record<Status, string> = {
  todo:        'text-gray-400',
  in_progress: 'text-blue-400',
  in_review:   'text-purple-400',
  done:        'text-green-400',
}

const columnDots: Record<Status, string> = {
  todo:        'bg-gray-400',
  in_progress: 'bg-blue-400',
  in_review:   'bg-purple-400',
  done:        'bg-green-400',
}

export function Column({ column, tasks, onAddTask, onDelete, onClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="flex flex-col w-72 shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${columnDots[column.id]}`} />
          <span className={`text-sm font-medium ${columnColors[column.id]}`}>
            {column.title}
          </span>
          <span className="text-xs text-gray-600 bg-gray-800 px-1.5 py-0.5 rounded">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Droppable area */}
      <div
        ref={setNodeRef}
        className={`flex flex-col gap-2 flex-1 min-h-32 rounded-xl p-2 transition-colors ${
          isOver ? 'bg-gray-800/50' : 'bg-transparent'
        }`}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onDelete={onDelete} onClick={onClick} />
          ))}
        </SortableContext>

        {/* Empty state */}
        {tasks.length === 0 && !isOver && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-700 text-xs">No tasks</p>
          </div>
        )}

        {/* Add task button */}
        <button
          onClick={() => onAddTask(column.id)}
          className="mt-1 w-full text-left text-gray-600 hover:text-gray-400 text-sm px-2 py-1.5 rounded-lg hover:bg-gray-800 transition-colors"
        >
          + Add task
        </button>
      </div>
    </div>
  )
}