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
      className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] left-0 right-0 z-40"
    >
      <div className="flex gap-[10px] px-[18px] pt-2 pb-1.5 bg-[rgba(247,241,231,0.94)] backdrop-blur-[8px]">
        <select
          value={storeId ?? ''}
          onChange={e => setStoreId(e.target.value || null)}
          className="flex-1 px-[18px] py-[11px] rounded-full bg-surface border border-border text-[14px] text-text appearance-none"
        >
          <option value="">No store</option>
          {stores.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select
          value={categoryId ?? ''}
          onChange={e => setCategoryId(e.target.value || null)}
          className="flex-1 px-[18px] py-[11px] rounded-full bg-surface border border-border text-[14px] text-text appearance-none"
        >
          <option value="">No category</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="flex gap-[10px] px-[18px] pb-3 pt-1.5 bg-[rgba(247,241,231,0.94)] backdrop-blur-[8px]">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Add to your list…"
          className="flex-1 px-[18px] py-[13px] rounded-full bg-surface border border-border text-[15px] text-text placeholder:text-faint focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="shrink-0 w-[50px] h-[50px] rounded-full bg-primary flex items-center justify-center disabled:opacity-40 transition-opacity"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fffdf9" strokeWidth={2.5} strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </form>
  )
}
