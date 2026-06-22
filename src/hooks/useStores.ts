import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Store } from '../types'

export function useStores() {
  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)

  const fetchStores = useCallback(async () => {
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .order('sort_order')

    if (!error && data) setStores(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchStores()

    const onFocus = () => fetchStores()
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') onFocus()
    })
  }, [fetchStores])

  const addStore = async (name: string) => {
    const maxOrder = stores.length > 0 ? Math.max(...stores.map(s => s.sort_order)) + 1 : 0
    const optimistic: Store = {
      id: crypto.randomUUID(),
      name,
      color: null,
      sort_order: maxOrder,
      created_at: new Date().toISOString(),
    }
    setStores(prev => [...prev, optimistic])

    const { data, error } = await supabase
      .from('stores')
      .insert({ name, sort_order: maxOrder })
      .select()
      .single()

    if (error) {
      setStores(prev => prev.filter(s => s.id !== optimistic.id))
      return
    }
    setStores(prev => prev.map(s => s.id === optimistic.id ? data : s))
  }

  const renameStore = async (id: string, name: string) => {
    setStores(prev => prev.map(s => s.id === id ? { ...s, name } : s))

    const { error } = await supabase.from('stores').update({ name }).eq('id', id)
    if (error) fetchStores()
  }

  const updateStoreColor = async (id: string, color: string) => {
    setStores(prev => prev.map(s => s.id === id ? { ...s, color } : s))

    const { error } = await supabase.from('stores').update({ color }).eq('id', id)
    if (error) fetchStores()
  }

  const deleteStore = async (id: string) => {
    const prev = stores
    setStores(s => s.filter(st => st.id !== id))

    const { error } = await supabase.from('stores').delete().eq('id', id)
    if (error) setStores(prev)
  }

  return { stores, loading, addStore, renameStore, updateStoreColor, deleteStore, refetch: fetchStores }
}
