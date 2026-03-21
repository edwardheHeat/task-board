import { useState } from 'react'
import type { Status, Priority } from '../types'
import type { Label } from '../types'
import { LabelPicker } from './LabelPicker'

interface Props {
  initialStatus: Status
  labels: Label[]
  onClose: () => void
  onCreateLabel: (name: string, color: string) => Promise<Label>
  onSubmit: (data: {
    title: string
    description: string
    priority: Priority
    due_date: string
    status: Status
    labelIds: string[]
  }) => void
}

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'low',    label: 'Low',    color: 'text-gray-400' },
  { value: 'normal', label: 'Normal', color: 'text-blue-400' },
  { value: 'high',   label: 'High',   color: 'text-red-400'  },
]

export function TaskModal({ initialStatus, labels, onClose, onCreateLabel, onSubmit }: Props) {
  const [title, setTitle]             = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority]       = useState<Priority>('normal')
  const [due_date, setDueDate]        = useState('')
  const [error, setError]             = useState('')
  const [selectedLabelIds, setSelectedLabelIds] = useState<string[]>([])

  const toggleLabel = (labelId: string) => {
    setSelectedLabelIds(prev =>
      prev.includes(labelId) ? prev.filter(id => id !== labelId) : [...prev, labelId]
    )
  }

  const handleCreateLabel = async (name: string, color: string) => {
    const label = await onCreateLabel(name, color)
    if (label) setSelectedLabelIds(prev => [...prev, label.id])
  }

  const handleSubmit = () => {
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    onSubmit({ title: title.trim(), description, priority, due_date, status: initialStatus, labelIds: selectedLabelIds })
    onClose()
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-white mb-5">New Task</h2>

        {/* Title */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-400 mb-1.5 block">
            Title <span className="text-red-400">*</span>
          </label>
          <input
            autoFocus
            type="text"
            value={title}
            onChange={e => { setTitle(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="What needs to be done?"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
          />
          {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-400 mb-1.5 block">
            Description
          </label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Add more details..."
            rows={3}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        {/* Priority */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-400 mb-1.5 block">
            Priority
          </label>
          <div className="flex gap-2">
            {priorityOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setPriority(opt.value)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  priority === opt.value
                    ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                    : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Due Date */}
        <div className="mb-6">
          <label className="text-xs font-medium text-gray-400 mb-1.5 block">
            Due Date
          </label>
          <input
            type="date"
            value={due_date}
            onChange={e => setDueDate(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg border border-gray-700 text-gray-400 text-sm hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  )
}