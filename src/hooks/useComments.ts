import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { Session } from '@supabase/supabase-js'

export interface Comment {
  id: string
  task_id: string
  user_id: string
  content: string
  created_at: string
}

export function useComments(taskId: string, session: Session) {
  const [comments, setComments]   = useState<Comment[]>([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState<string | null>(null)

  const fetchComments = async () => {
    setLoading(true)

    console.log('Fetching comments for task:', taskId)
    console.log('Session user:', session.user.id)

    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('task_id', taskId)
      .order('created_at', { ascending: true })

    console.log('Comments result:', data, error)
    
    if (error) setError(error.message)
    else setComments(data as Comment[])
    setLoading(false)
  }

  const addComment = async (content: string) => {
    const { data, error } = await supabase
      .from('comments')
      .insert({
        task_id: taskId,
        content,
        user_id: session.user.id
      })
      .select()
      .single()

    if (error) setError(error.message)
    else setComments(prev => [...prev, data as Comment])
  }

  useEffect(() => {
    fetchComments()
  }, [taskId])

  return { comments, loading, error, addComment }
}