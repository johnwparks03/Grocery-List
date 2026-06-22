import type { Store } from '../../types'

interface Props {
  stores: Store[]
  activeStoreId: string | null
  onSelect: (storeId: string | null) => void
}

export function StoreFilterBar({ stores, activeStoreId, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto px-[22px] pt-[18px] pb-1 scrollbar-none">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-[9px] rounded-full text-[13px] font-semibold transition-colors ${
          activeStoreId === null
            ? 'bg-primary text-surface-alt'
            : 'bg-surface border border-border text-text-muted'
        }`}
      >
        All
      </button>
      {stores.map(store => (
        <button
          key={store.id}
          onClick={() => onSelect(store.id)}
          className={`shrink-0 px-4 py-[9px] rounded-full text-[13px] font-semibold transition-colors ${
            activeStoreId === store.id
              ? 'bg-primary text-surface-alt'
              : 'bg-surface border border-border text-text-muted'
          }`}
        >
          {store.name}
        </button>
      ))}
    </div>
  )
}
