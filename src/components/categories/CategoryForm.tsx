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
    <form onSubmit={handleSubmit} className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] left-0 right-0 z-40">
      <div className="flex gap-[10px] px-[18px] py-3 bg-[rgba(247,241,231,0.94)] backdrop-blur-[8px]">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="New category name…"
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
