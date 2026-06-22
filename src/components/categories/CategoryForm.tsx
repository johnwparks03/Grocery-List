import { useState } from 'react'

interface Props {
  onAdd: (name: string) => void
}

export function CategoryForm({ onAdd }: Props) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setName('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 px-4 py-3">
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="New category name..."
        className="flex-1 px-4 py-3 rounded-lg bg-surface-alt border border-border text-base text-text placeholder:text-text-muted"
      />
      <button
        type="submit"
        disabled={!name.trim()}
        className="px-5 py-3 rounded-lg bg-primary text-white font-medium text-base disabled:opacity-40 transition-opacity"
      >
        Add
      </button>
    </form>
  )
}
