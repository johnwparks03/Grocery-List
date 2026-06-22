import type { Store } from '../../types'

interface Props {
  stores: Store[]
  activeStoreId: string | null
  onSelect: (storeId: string | null) => void
}

export function StoreFilterBar({ stores, activeStoreId, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          activeStoreId === null
            ? 'bg-primary text-white'
            : 'bg-surface text-text-muted border border-border'
        }`}
      >
        All
      </button>
      {stores.map(store => (
        <button
          key={store.id}
          onClick={() => onSelect(store.id)}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeStoreId === store.id
              ? 'bg-primary text-white'
              : 'bg-surface text-text-muted border border-border'
          }`}
        >
          {store.name}
        </button>
      ))}
    </div>
  )
}
