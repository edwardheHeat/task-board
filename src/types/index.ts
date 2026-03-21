export type Status = 'todo' | 'in_progress' | 'in_review' | 'done'
export type Priority = 'low' | 'normal' | 'high'

export interface Task {
  id: string
  title: string
  description?: string
  status: Status
  priority: Priority
  due_date?: string
  user_id: string
  created_at: string
  labels?: Label[]
}

export interface Column {
  id: Status
  title: string
}

export const COLUMNS: Column[] = [
  { id: 'todo',        title: 'To Do' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'in_review',   title: 'In Review' },
  { id: 'done',        title: 'Done' },
]

export interface Label {
  id: string
  name: string
  color: string
  user_id: string
  created_at: string
}

export const LABEL_COLORS = [
  { value: 'bg-red-500',    text: 'text-red-500',    label: 'Red'    },
  { value: 'bg-orange-500', text: 'text-orange-500', label: 'Orange' },
  { value: 'bg-yellow-500', text: 'text-yellow-500', label: 'Yellow' },
  { value: 'bg-green-500',  text: 'text-green-500',  label: 'Green'  },
  { value: 'bg-blue-500',   text: 'text-blue-500',   label: 'Blue'   },
  { value: 'bg-purple-500', text: 'text-purple-500', label: 'Purple' },
  { value: 'bg-pink-500',   text: 'text-pink-500',   label: 'Pink'   },
]