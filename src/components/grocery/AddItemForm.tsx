import { useState, useEffect } from 'react'
import type { Store, Category } from '../../types'

interface Props {
  stores: Store[]
  categories: Category[]
  defaultStoreId: string | null
  onAdd: (name: string, storeId: string | null, categoryId: string | null) => void
}

export function AddItemForm({ stores, categories, defaultStoreId, onAdd }: Props) {
  const [name, setName] = useState('')
  const [storeId, setStoreId] = useState<string | null>(defaultStoreId)
  const [categoryId, setCategoryId] = useState<string | null>(null)

  useEffect(() => {
    setStoreId(defaultStoreId)
  }, [defaultStoreId])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return

    onAdd(trimmed, storeId, categoryId)
    setName('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] left-0 right-0 bg-surface border-t border-border px-4 py-3 z-40"
    >
      <div className="flex gap-2 mb-2">
        <select
          value={storeId ?? ''}
          onChange={e => setStoreId(e.target.value || null)}
          className="flex-1 text-sm px-3 py-2 rounded-lg bg-surface-alt border border-border text-text"
        >
          <option value="">No store</option>
          {stores.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select
          value={categoryId ?? ''}
          onChange={e => setCategoryId(e.target.value || null)}
          className="flex-1 text-sm px-3 py-2 rounded-lg bg-surface-alt border border-border text-text"
        >
          <option value="">No category</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Add an item..."
          className="flex-1 px-4 py-3 rounded-lg bg-surface-alt border border-border text-base text-text placeholder:text-text-muted"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="px-5 py-3 rounded-lg bg-primary text-white font-medium text-base disabled:opacity-40 transition-opacity"
        >
          Add
        </button>
      </div>
    </form>
  )
}
