import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { Task, Status, Priority } from '../types'

export function useTasks(session: Session) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch all tasks for the current user
  const fetchTasks = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) setError(error.message)
    else setTasks(data as Task[])
    setLoading(false)
  }

  // Create a new task
  const createTask = async (
  title: string,
  status: Status,
  description?: string,
  priority?: Priority,
  due_date?: string
) => {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      title,
      status,
      description,
      priority: priority ?? 'normal',
      due_date: due_date || null,
      user_id: session.user.id
    })
    .select()
    .single()

  if (error) setError(error.message)
  else setTasks(prev => [...prev, data as Task])
}

  // Update task status (called after drag and drop)
  const updateTaskStatus = async (taskId: string, status: Status) => {
    setTasks(prev =>
      prev.map(t => t.id === taskId ? { ...t, status } : t)
    )

    const { error } = await supabase
      .from('tasks')
      .update({ status })
      .eq('id', taskId)

    if (error) {
      setError(error.message)
      fetchTasks() // revert on error
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [session])

  const deleteTask = async (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId))

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)

    if (error) {
      setError(error.message)
      fetchTasks() // revert on error
    }
  }

  return { tasks, loading, error, createTask, updateTaskStatus, deleteTask }
}

