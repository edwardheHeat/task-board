import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { Session } from '@supabase/supabase-js'
import type { Label } from '../types'

export function useLabels(session: Session) {
  const [labels, setLabels]   = useState<Label[]>([])
  const [loading, setLoading] = useState(true)

  const fetchLabels = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('labels')
      .select('*')
      .order('created_at', { ascending: true })

    if (!error) setLabels(data as Label[])
    setLoading(false)
  }

  const createLabel = async (name: string, color: string) => {
    const { data, error } = await supabase
      .from('labels')
      .insert({ name, color, user_id: session.user.id })
      .select()
      .single()

    if (!error) setLabels(prev => [...prev, data as Label])
    return data as Label
  }

  const addLabelToTask = async (taskId: string, labelId: string) => {
    await supabase
      .from('task_labels')
      .insert({ task_id: taskId, label_id: labelId })
  }

  const removeLabelFromTask = async (taskId: string, labelId: string) => {
    await supabase
      .from('task_labels')
      .delete()
      .eq('task_id', taskId)
      .eq('label_id', labelId)
  }

  const getLabelsForTask = async (taskId: string): Promise<Label[]> => {
    const { data, error } = await supabase
      .from('task_labels')
      .select('label_id, labels(*)')
      .eq('task_id', taskId)

    if (error || !data) return []
    return data.map((row: any) => row.labels) as Label[]
  }

  useEffect(() => {
    fetchLabels()
  }, [session])

  return { labels, loading, createLabel, addLabelToTask, removeLabelFromTask, getLabelsForTask }
}