import { useState } from 'react'
import { DndContext, closestCorners, type DragEndEvent } from '@dnd-kit/core'
import { COLUMNS, type Status, type Priority } from '../types'
import type { Session } from '@supabase/supabase-js'
import { useTasks } from '../hooks/useTasks'
import { Column } from './Column'
import { TaskModal } from './TaskModal'
import { FilterBar } from './FilterBar'
import { TaskDetailPanel } from './TaskDetailPanel'
import type { Task } from '../types'
import { useLabels } from '../hooks/useLabels'

interface Props {
  session: Session
}

export function Board({ session }: Props) {
  const { tasks, loading, error, createTask, updateTaskStatus, deleteTask } = useTasks(session)
  const [modalStatus, setModalStatus]   = useState<Status | null>(null)
  const [search, setSearch]             = useState('')
  const [priority, setPriority]         = useState<Priority | 'all'>('all')
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const { labels, createLabel } = useLabels(session)

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    const taskId = active.id as string
    const newStatus = over.id as string
    const task = tasks.find(t => t.id === taskId)
    if (task && task.status !== newStatus) {
      updateTaskStatus(taskId, newStatus as Status)
    }
  }

  // Filter tasks based on search and priority
  const filteredTasks = tasks.filter(task => {
    const matchesSearch   = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesPriority = priority === 'all' || task.priority === priority
    return matchesSearch && matchesPriority
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-400 animate-pulse">Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="px-8 py-5 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-white">My Board</h1>
        </div>
        {/* Stats */}
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">{tasks.length}</span>
            <span className="text-gray-500 text-sm">Total</span>
          </div>
          <div className="w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-green-400">
              {tasks.filter(t => t.status === 'done').length}
            </span>
            <span className="text-gray-500 text-sm">Completed</span>
          </div>
          <div className="w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-red-400">
              {tasks.filter(t => {
                if (!t.due_date || t.status === 'done') return false
                const today = new Date()
                today.setHours(0, 0, 0, 0)
                return new Date(t.due_date) < today
              }).length}
            </span>
            <span className="text-gray-500 text-sm">Overdue</span>
          </div>
          <div className="w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-400">
              {tasks.filter(t => t.status !== 'done').length}
            </span>
            <span className="text-gray-500 text-sm">In Progress</span>
          </div>
        </div>
      </header>

      {/* Filter bar */}
      <FilterBar
        search={search}
        priority={priority}
        onSearchChange={setSearch}
        onPriorityChange={setPriority}
      />

      {/* Error banner */}
      {error && (
        <div className="mx-8 mt-4 px-4 py-2 bg-red-950 border border-red-800 text-red-400 text-sm rounded-lg">
          {error}
        </div>
      )}

      {/* Board */}
      <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
        <div className="flex gap-4 p-8 overflow-x-auto flex-1">
          {COLUMNS.map(col => (
          <Column
            key={col.id}
            column={col}
            tasks={filteredTasks.filter(t => t.status === col.id)}
            onAddTask={(status) => setModalStatus(status)}
            onDelete={deleteTask}
            onClick={(task) => {setSelectedTask(task)}}
          />
          ))}
        </div>
      </DndContext>

      {/* Modal */}
      {modalStatus && (
        <TaskModal
          initialStatus={modalStatus}
          labels={labels}
          onClose={() => setModalStatus(null)}
          onCreateLabel={createLabel}
          onSubmit={({ title, description, priority, due_date, status, labelIds }) =>
            createTask(title, status, description, priority, due_date, labelIds)
          }
        />
      )}

      {/* Task detail panel */}
      {selectedTask && (
        <TaskDetailPanel
          task={selectedTask}
          session={session}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  )
}