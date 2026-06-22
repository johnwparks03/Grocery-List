import { useState } from 'react'
import type { Store } from '../../types'
import { getStoreTint } from '../../lib/categoryColors'
import { ColorPicker } from '../ui/ColorPicker'

interface Props {
  stores: Store[]
  onRename: (id: string, name: string) => void
  onUpdateColor: (id: string, color: string) => void
  onDelete: (id: string) => void
}

export function StoreList({ stores, onRename, onUpdateColor, onDelete }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [colorPickerId, setColorPickerId] = useState<string | null>(null)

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
    <div className="mx-[18px] bg-surface rounded-[22px] py-[6px] shadow-[0_6px_18px_-8px_rgba(95,75,40,0.25)]">
      {stores.map((store, i) => {
        const defaultTint = getStoreTint(i)
        const bg = store.color ? store.color + '20' : defaultTint.bg
        const fg = store.color || defaultTint.text
        const isEditing = editingId === store.id
        const isDeleting = confirmDeleteId === store.id
        const showColorPicker = colorPickerId === store.id

        return (
          <div key={store.id}>
            {isEditing ? (
              <div className="flex items-center gap-3 px-[18px] py-[11px]">
                <button
                  onClick={() => setColorPickerId(showColorPicker ? null : store.id)}
                  className="shrink-0 w-[38px] h-[38px] rounded-xl flex items-center justify-center font-bold text-[16px]"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  {store.name[0]}
                </button>
                <input
                  autoFocus
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && saveEdit()}
                  className="flex-1 px-[14px] py-[9px] rounded-xl bg-edit-bg border-2 border-primary text-[16px] text-text focus:outline-none"
                />
                <button
                  onClick={saveEdit}
                  className="shrink-0 px-[14px] py-[9px] rounded-xl bg-primary text-surface text-[14px] font-semibold"
                >
                  Save
                </button>
              </div>
            ) : isDeleting ? (
              <div className="flex items-center gap-[14px] px-[18px] py-3 mx-2 my-[2px] bg-confirm-bg rounded-[14px]">
                <div
                  className="shrink-0 w-[38px] h-[38px] rounded-xl flex items-center justify-center font-bold text-[16px]"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  {store.name[0]}
                </div>
                <span className="flex-1 text-[16px] font-semibold text-text">{store.name}</span>
                <button
                  onClick={() => { onDelete(store.id); setConfirmDeleteId(null) }}
                  className="shrink-0 px-[14px] py-2 rounded-[10px] bg-danger text-white text-[14px] font-semibold"
                >
                  Delete
                </button>
                <button
                  onClick={() => setConfirmDeleteId(null)}
                  className="shrink-0 px-[14px] py-2 rounded-[10px] bg-cancel-bg text-text-muted text-[14px] font-semibold"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-[14px] px-[18px] py-[13px]">
                <button
                  onClick={() => setColorPickerId(showColorPicker ? null : store.id)}
                  className="shrink-0 w-[38px] h-[38px] rounded-xl flex items-center justify-center font-bold text-[16px] hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  {store.name[0]}
                </button>
                <span className="flex-1 text-[16px] font-semibold text-text">{store.name}</span>
                <button onClick={() => startEdit(store)} className="p-1 text-icon-muted hover:text-primary transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button onClick={() => setConfirmDeleteId(store.id)} className="p-1 text-icon-muted hover:text-danger transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            )}
            {showColorPicker && (
              <ColorPicker
                value={store.color}
                onChange={color => onUpdateColor(store.id, color)}
                onClose={() => setColorPickerId(null)}
              />
            )}
            {i < stores.length - 1 && <div className="h-px bg-divider mx-[18px]" />}
          </div>
        )
      })}

      {stores.length === 0 && (
        <div className="px-6 py-14 text-center">
          <p className="text-text-muted text-[15px]">No stores yet</p>
          <p className="text-faint text-[13px] mt-1">Add one below to get started</p>
        </div>
      )}
    </div>
  )
}
