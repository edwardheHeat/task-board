import { useState } from 'react'
import type { Label } from '../types'
import { LABEL_COLORS } from '../types'

interface Props {
  labels: Label[]
  selectedIds: string[]
  onToggle: (labelId: string) => void
  onCreateLabel: (name: string, color: string) => void
}

export function LabelPicker({ labels, selectedIds, onToggle, onCreateLabel }: Props) {
  const [creating, setCreating]   = useState(false)
  const [newName, setNewName]     = useState('')
  const [newColor, setNewColor]   = useState(LABEL_COLORS[4].value)

  const handleCreate = () => {
    if (!newName.trim()) return
    onCreateLabel(newName.trim(), newColor)
    setNewName('')
    setCreating(false)
  }

  return (
    <div>
      <label className="text-xs font-medium text-gray-400 mb-1.5 block">Labels</label>

      {/* Existing labels */}
      <div className="flex flex-wrap gap-2 mb-2">
        {labels.map(label => (
          <button
            key={label.id}
            onClick={() => onToggle(label.id)}
            className={`text-xs px-2 py-1 rounded-full text-white font-medium transition-opacity ${label.color} ${
              selectedIds.includes(label.id) ? 'opacity-100 ring-2 ring-white/30' : 'opacity-40'
            }`}
          >
            {label.name}
          </button>
        ))}
      </div>

      {/* Create new label */}
      {creating ? (
        <div className="flex flex-col gap-2 p-3 bg-gray-800 rounded-lg">
          <input
            autoFocus
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Label name"
            className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <div className="flex gap-1 flex-wrap">
            {LABEL_COLORS.map(c => (
              <button
                key={c.value}
                onClick={() => setNewColor(c.value)}
                className={`w-5 h-5 rounded-full ${c.value} ${
                  newColor === c.value ? 'ring-2 ring-white/50' : ''
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCreate}
              className="flex-1 text-xs py-1 bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors"
            >
              Create
            </button>
            <button
              onClick={() => setCreating(false)}
              className="flex-1 text-xs py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setCreating(true)}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          + Create label
        </button>
      )}
    </div>
  )
}