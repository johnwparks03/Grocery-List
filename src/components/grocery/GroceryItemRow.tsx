import type { GroceryItem } from '../../types'

interface Props {
  item: GroceryItem
  showStore: boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function GroceryItemRow({ item, showStore, onToggle, onDelete }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-surface border-b border-border">
      <button
        onClick={() => onToggle(item.id)}
        className={`shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
          item.is_purchased
            ? 'bg-primary border-primary'
            : 'border-text-muted'
        }`}
      >
        {item.is_purchased && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <span className={`text-base ${item.is_purchased ? 'line-through text-text-muted' : 'text-text'}`}>
          {item.name}
        </span>
        {showStore && item.stores?.name && (
          <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-surface-alt text-text-muted">
            {item.stores.name}
          </span>
        )}
      </div>

      <button
        onClick={() => onDelete(item.id)}
        className="shrink-0 p-2 text-text-muted hover:text-danger transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}
