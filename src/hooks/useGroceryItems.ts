import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { GroceryItem } from '../types'

export function useGroceryItems(storeId?: string | null) {
  const [items, setItems] = useState<GroceryItem[]>([])
  const [loading, setLoading] = useState(true)

  const fetchItems = useCallback(async () => {
    let query = supabase
      .from('grocery_items')
      .select('*, stores(name, color), categories(name, color)')
      .order('is_archived')
      .order('is_purchased')
      .order('sort_order')

    if (storeId) {
      query = query.eq('store_id', storeId)
    }

    const { data, error } = await query

    if (!error && data) setItems(data)
    setLoading(false)
  }, [storeId])

  useEffect(() => {
    fetchItems()

    const handler = () => {
      if (document.visibilityState === 'visible') fetchItems()
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [fetchItems])

  const addItem = async (name: string, itemStoreId?: string | null, categoryId?: string | null) => {
    const maxOrder = items.length > 0 ? Math.max(...items.map(i => i.sort_order)) + 1 : 0
    const optimistic: GroceryItem = {
      id: crypto.randomUUID(),
      name,
      store_id: itemStoreId ?? null,
      category_id: categoryId ?? null,
      is_purchased: false,
      is_archived: false,
      sort_order: maxOrder,
      created_at: new Date().toISOString(),
    }
    setItems(prev => [...prev, optimistic])

    const { data, error } = await supabase
      .from('grocery_items')
      .insert({
        name,
        store_id: itemStoreId ?? null,
        category_id: categoryId ?? null,
        sort_order: maxOrder,
      })
      .select('*, stores(name, color), categories(name, color)')
      .single()

    if (error) {
      setItems(prev => prev.filter(i => i.id !== optimistic.id))
      return
    }
    setItems(prev => prev.map(i => i.id === optimistic.id ? data : i))
  }

  const togglePurchased = async (id: string) => {
    const item = items.find(i => i.id === id)
    if (!item) return

    setItems(prev => prev.map(i => i.id === id ? { ...i, is_purchased: !i.is_purchased } : i))

    const { error } = await supabase
      .from('grocery_items')
      .update({ is_purchased: !item.is_purchased })
      .eq('id', id)

    if (error) fetchItems()
  }

  const updateItem = async (id: string, updates: { name?: string; store_id?: string | null; category_id?: string | null }) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i))

    const { error } = await supabase
      .from('grocery_items')
      .update(updates)
      .eq('id', id)

    // Re-fetch to get updated joined store/category names
    await fetchItems()
    if (error) fetchItems()
  }

  const deleteItem = async (id: string) => {
    const prev = items
    setItems(i => i.filter(item => item.id !== id))

    const { error } = await supabase.from('grocery_items').delete().eq('id', id)
    if (error) setItems(prev)
  }

  const archiveItem = async (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, is_archived: true, is_purchased: false } : i))

    const { error } = await supabase
      .from('grocery_items')
      .update({ is_archived: true, is_purchased: false })
      .eq('id', id)

    if (error) fetchItems()
  }

  const unarchiveItem = async (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, is_archived: false } : i))

    const { error } = await supabase
      .from('grocery_items')
      .update({ is_archived: false })
      .eq('id', id)

    if (error) fetchItems()
  }

  const clearPurchased = async () => {
    const purchased = items.filter(i => i.is_purchased)
    if (purchased.length === 0) return

    setItems(prev => prev.filter(i => !i.is_purchased))

    const ids = purchased.map(i => i.id)
    const { error } = await supabase.from('grocery_items').delete().in('id', ids)
    if (error) fetchItems()
  }

  const groupedByCategory = () => {
    const active = items.filter(i => !i.is_archived)
    const unpurchased = active.filter(i => !i.is_purchased)
    const purchased = active.filter(i => i.is_purchased)
    const archived = items.filter(i => i.is_archived)

    const groups: Record<string, { categoryName: string; categoryColor: string | null; items: GroceryItem[] }> = {}

    for (const item of unpurchased) {
      const key = item.category_id ?? 'uncategorized'
      const name = item.categories?.name ?? 'Uncategorized'
      const color = item.categories?.color ?? null
      if (!groups[key]) groups[key] = { categoryName: name, categoryColor: color, items: [] }
      groups[key].items.push(item)
    }

    return { groups, purchased, archived }
  }

  return { items, loading, addItem, togglePurchased, updateItem, deleteItem, archiveItem, unarchiveItem, clearPurchased, groupedByCategory, refetch: fetchItems }
}
