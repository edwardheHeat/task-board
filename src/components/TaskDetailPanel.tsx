import { useState } from 'react'
import type { Task } from '../types'
import type { Session } from '@supabase/supabase-js'
import { useComments } from '../hooks/useComments'

interface Props {
  task: Task
  session: Session
  onClose: () => void
}

const priorityStyles = {
  low:    'bg-gray-800 text-gray-400',
  normal: 'bg-blue-950 text-blue-400',
  high:   'bg-red-950 text-red-400',
}

const statusLabels = {
  todo:        'To Do',
  in_progress: 'In Progress',
  in_review:   'In Review',
  done:        'Done',
}

function timeAgo(date: string) {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000)
  if (seconds < 60)   return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}

export function TaskDetailPanel({ task, session, onClose }: Props) {
  const { comments, loading, addComment } = useComments(task.id, session)
  const [newComment, setNewComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!newComment.trim()) return
    setSubmitting(true)
    await addComment(newComment.trim())
    setNewComment('')
    setSubmitting(false)
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-end z-50"
      onClick={onClose}
    >
      {/* Panel */}
      <div
        className="bg-gray-900 border border-gray-800 h-full w-full max-w-md flex flex-col shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="text-base font-semibold text-white truncate pr-4">{task.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-300 transition-colors shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Task details */}
        <div className="px-6 py-4 border-b border-gray-800 flex gap-3 flex-wrap">
          <span className={`text-xs px-2 py-1 rounded font-medium ${priorityStyles[task.priority]}`}>
            {task.priority} priority
          </span>
          <span className="text-xs px-2 py-1 rounded font-medium bg-gray-800 text-gray-400">
            {statusLabels[task.status]}
          </span>
          {task.due_date && (
            <span className="text-xs px-2 py-1 rounded font-medium bg-gray-800 text-gray-400">
              Due {new Date(task.due_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
          )}
        </div>

        {/* Description */}
        {task.description && (
          <div className="px-6 py-4 border-b border-gray-800">
            <p className="text-xs font-medium text-gray-500 mb-1">Description</p>
            <p className="text-sm text-gray-300">{task.description}</p>
          </div>
        )}

        {/* Comments */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <p className="text-xs font-medium text-gray-500 mb-3">
            Comments {comments.length > 0 && `(${comments.length})`}
          </p>

          {loading ? (
            <p className="text-xs text-gray-600 animate-pulse">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="text-xs text-gray-700">No comments yet. Be the first to add one!</p>
          ) : (
            <div className="flex flex-col gap-4">
              {comments.map(comment => (
                <div key={comment.id} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-medium">
                      G
                    </div>
                    <span className="text-xs text-gray-500">{timeAgo(comment.created_at)}</span>
                  </div>
                  <p className="text-sm text-gray-300 ml-8">{comment.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add comment */}
        <div className="px-6 py-4 border-t border-gray-800">
          <textarea
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit()
              }
            }}
            placeholder="Write a comment... (Enter to submit)"
            rows={3}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
          <button
            onClick={handleSubmit}
            disabled={submitting || !newComment.trim()}
            className="mt-2 w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
          >
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </div>
      </div>
    </div>
  )
}