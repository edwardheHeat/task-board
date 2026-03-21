import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Task } from '../types'

interface Props {
  task: Task
  onDelete: (taskId: string) => void
  onClick: (task: Task) => void
}

const priorityStyles = {
  low:    'bg-gray-800 text-gray-400',
  normal: 'bg-blue-950 text-blue-400',
  high:   'bg-red-950 text-red-400',
}

function getDueDateIndicator(due_date: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const due = new Date(due_date)
  due.setHours(0, 0, 0, 0)

  const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays < 0)   return { label: 'Overdue',       style: 'bg-red-950 text-red-400 border border-red-800' }
  if (diffDays === 0) return { label: 'Due today',     style: 'bg-orange-950 text-orange-400 border border-orange-800' }
  if (diffDays <= 3)  return { label: `Due in ${diffDays}d`, style: 'bg-yellow-950 text-yellow-400 border border-yellow-800' }

  return {
    label: new Date(due_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    style: 'bg-gray-800 text-gray-500 border border-gray-700'
  }
}

export function TaskCard({ task, onDelete, onClick }: Props) {
  const [hovered, setHovered] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const dueDateInfo = task.due_date ? getDueDateIndicator(task.due_date) : null

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(task)}
      className={`relative bg-gray-900 border border-gray-800 rounded-lg p-3 cursor-grab active:cursor-grabbing transition-shadow ${
        isDragging ? 'shadow-2xl shadow-black/50 opacity-50' : 'hover:border-gray-700'
      }`}
    >
      {/* Delete button */}
      {hovered && !isDragging && (
        <button
          onPointerDown={e => e.stopPropagation()}
          onClick={e => { e.stopPropagation(); onDelete(task.id) }}
          className="absolute top-2 right-2 w-5 h-5 flex items-center justify-center rounded text-gray-600 hover:text-red-400 hover:bg-red-950 transition-colors text-xs"
        >
          ✕
        </button>
      )}

      <p className="text-sm text-gray-100 font-medium pr-5">{task.title}</p>

      {task.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
      )}

      {task.labels && task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {task.labels.map(label => (
            <span
              key={label.id}
              className={`text-xs px-1.5 py-0.5 rounded-full text-white font-medium ${label.color}`}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>

        {dueDateInfo && (
          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${dueDateInfo.style}`}>
            {dueDateInfo.label}
          </span>
        )}
      </div>
    </div>
  )
}