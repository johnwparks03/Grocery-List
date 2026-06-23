import { useState } from 'react'
import type { GroceryItem, Store, Category } from '../../types'

interface Props {
  item: GroceryItem
  showStore: boolean
  stores: Store[]
  categories: Category[]
  onToggle: (id: string) => void
  onUpdate: (id: string, updates: { name?: string; store_id?: string | null; category_id?: string | null }) => void
  onDelete: (id: string) => void
  onArchive?: (id: string) => void
  onUnarchive?: (id: string) => void
}

export function GroceryItemRow({ item, showStore, stores, categories, onToggle, onUpdate, onDelete, onArchive, onUnarchive }: Props) {
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(item.name)
  const [editStoreId, setEditStoreId] = useState<string | null>(item.store_id)
  const [editCategoryId, setEditCategoryId] = useState<string | null>(item.category_id)

  const startEdit = () => {
    setEditName(item.name)
    setEditStoreId(item.store_id)
    setEditCategoryId(item.category_id)
    setEditing(true)
  }

  const saveEdit = () => {
    const trimmed = editName.trim()
    if (!trimmed) { setEditing(false); return }

    const updates: { name?: string; store_id?: string | null; category_id?: string | null } = {}
    if (trimmed !== item.name) updates.name = trimmed
    if (editStoreId !== item.store_id) updates.store_id = editStoreId
    if (editCategoryId !== item.category_id) updates.category_id = editCategoryId

    if (Object.keys(updates).length > 0) {
      onUpdate(item.id, updates)
    }
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="px-4 py-[9px]">
        <div className="flex items-center gap-3">
          <input
            autoFocus
            value={editName}
            onChange={e => setEditName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && saveEdit()}
            className="flex-1 px-[14px] py-[9px] rounded-full bg-edit-bg border-2 border-primary text-[16px] text-text focus:outline-none"
          />
          <button
            onClick={saveEdit}
            className="shrink-0 px-[14px] py-[9px] rounded-xl bg-primary text-surface text-[14px] font-semibold"
          >
            Save
          </button>
        </div>
        <div className="flex gap-2 mt-2">
          <select
            value={editStoreId ?? ''}
            onChange={e => setEditStoreId(e.target.value || null)}
            className="flex-1 px-[14px] py-[9px] rounded-full bg-surface border border-border text-[13px] text-text appearance-none"
          >
            <option value="">No store</option>
            {stores.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <select
            value={editCategoryId ?? ''}
            onChange={e => setEditCategoryId(e.target.value || null)}
            className="flex-1 px-[14px] py-[9px] rounded-full bg-surface border border-border text-[13px] text-text appearance-none"
          >
            <option value="">No category</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-[14px] px-4 py-[11px]">
      <button
        onClick={() => onToggle(item.id)}
        className={`shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
          item.is_purchased
            ? 'bg-primary'
            : 'border-2 border-[#d8cbb0]'
        }`}
      >
        {item.is_purchased && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fffdf9" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span className={`flex-1 text-[16px] ${item.is_purchased ? 'line-through text-faint' : 'text-text'}`}>
        {item.name}
      </span>

      {showStore && item.stores?.name && (
        <span className="shrink-0 text-[11px] font-semibold px-[10px] py-[3px] rounded-full bg-tag-bg text-tag-text">
          {item.stores.name}
        </span>
      )}

      {onUnarchive ? (
        <button onClick={() => onUnarchive(item.id)} className="shrink-0 p-1 text-accent-warm hover:text-primary transition-colors" title="Restore to list">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 14l-4-4 4-4" />
            <path d="M5 10h11a4 4 0 010 8h-1" />
          </svg>
        </button>
      ) : (
        <>
          {onArchive && (
            <button onClick={() => onArchive(item.id)} className="shrink-0 p-1 text-icon-muted hover:text-accent-warm transition-colors" title="Save for later">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
              </svg>
            </button>
          )}
          <button onClick={startEdit} className="shrink-0 p-1 text-icon-muted hover:text-primary transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </>
      )}
      <button onClick={() => onDelete(item.id)} className="shrink-0 p-1 text-icon-muted hover:text-danger transition-colors">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}
