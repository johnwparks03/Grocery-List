import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Category } from '../types'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCategories = useCallback(async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order')

    if (!error && data) setCategories(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchCategories()

    const handler = () => {
      if (document.visibilityState === 'visible') fetchCategories()
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [fetchCategories])

  const addCategory = async (name: string) => {
    const maxOrder = categories.length > 0 ? Math.max(...categories.map(c => c.sort_order)) + 1 : 0
    const optimistic: Category = {
      id: crypto.randomUUID(),
      name,
      color: null,
      sort_order: maxOrder,
      created_at: new Date().toISOString(),
    }
    setCategories(prev => [...prev, optimistic])

    const { data, error } = await supabase
      .from('categories')
      .insert({ name, sort_order: maxOrder })
      .select()
      .single()

    if (error) {
      setCategories(prev => prev.filter(c => c.id !== optimistic.id))
      return
    }
    setCategories(prev => prev.map(c => c.id === optimistic.id ? data : c))
  }

  const renameCategory = async (id: string, name: string) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, name } : c))

    const { error } = await supabase.from('categories').update({ name }).eq('id', id)
    if (error) fetchCategories()
  }

  const updateCategoryColor = async (id: string, color: string) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, color } : c))

    const { error } = await supabase.from('categories').update({ color }).eq('id', id)
    if (error) fetchCategories()
  }

  const deleteCategory = async (id: string) => {
    const prev = categories
    setCategories(c => c.filter(cat => cat.id !== id))

    const { error } = await supabase.from('categories').delete().eq('id', id)
    if (error) setCategories(prev)
  }

  return { categories, loading, addCategory, renameCategory, updateCategoryColor, deleteCategory, refetch: fetchCategories }
}
