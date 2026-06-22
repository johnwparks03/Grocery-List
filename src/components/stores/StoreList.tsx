import { useState } from 'react'
import type { Store } from '../../types'

interface Props {
  stores: Store[]
  onRename: (id: string, name: string) => void
  onDelete: (id: string) => void
}

export function StoreList({ stores, onRename, onDelete }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const startEdit = (store: Store) => {
    setEditingId(store.id)
    setEditName(store.name)
  }

  const saveEdit = () => {
    if (editingId && editName.trim()) {
      onRename(editingId, editName.trim())
    }
    setEditingId(null)
  }

  return (
    <div>
      {stores.map(store => (
        <div key={store.id} className="flex items-center gap-3 px-4 py-3 bg-surface border-b border-border">
          {editingId === store.id ? (
            <input
              autoFocus
              value={editName}
              onChange={e => setEditName(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={e => e.key === 'Enter' && saveEdit()}
              className="flex-1 px-3 py-2 rounded-lg bg-surface-alt border border-border text-base text-text"
            />
          ) : (
            <span className="flex-1 text-base text-text">{store.name}</span>
          )}

          <button
            onClick={() => startEdit(store)}
            className="p-2 text-text-muted hover:text-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          {confirmDeleteId === store.id ? (
            <div className="flex gap-2">
              <button
                onClick={() => { onDelete(store.id); setConfirmDeleteId(null) }}
                className="px-3 py-1 text-sm rounded-lg bg-danger text-white"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="px-3 py-1 text-sm rounded-lg bg-surface-alt text-text-muted border border-border"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDeleteId(store.id)}
              className="p-2 text-text-muted hover:text-danger transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      ))}

      {stores.length === 0 && (
        <div className="px-4 py-12 text-center text-text-muted">
          No stores yet. Add one below!
        </div>
      )}
    </div>
  )
}
