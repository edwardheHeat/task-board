import type { Priority } from '../types'

interface Props {
  search: string
  priority: Priority | 'all'
  onSearchChange: (value: string) => void
  onPriorityChange: (value: Priority | 'all') => void
}

const priorityOptions: { value: Priority | 'all'; label: string }[] = [
  { value: 'all',    label: 'All Priorities' },
  { value: 'low',    label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high',   label: 'High' },
]

export function FilterBar({ search, priority, onSearchChange, onPriorityChange }: Props) {
  return (
    <div className="flex items-center gap-3 px-8 py-3 border-b border-gray-800">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            ✕
          </button>
        )}
      </div>

      {/* Priority filter */}
      <select
        value={priority}
        onChange={e => onPriorityChange(e.target.value as Priority | 'all')}
        className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
      >
        {priorityOptions.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Active filter indicator */}
      {(search || priority !== 'all') && (
        <button
          onClick={() => { onSearchChange(''); onPriorityChange('all') }}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}