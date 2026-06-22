import type { GroceryItem } from '../../types'
import { GroceryItemRow } from './GroceryItemRow'

interface Props {
  categoryName: string
  items: GroceryItem[]
  showStore: boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function CategoryGroup({ categoryName, items, showStore, onToggle, onDelete }: Props) {
  if (items.length === 0) return null

  return (
    <div className="mb-2">
      <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted bg-surface-alt">
        {categoryName}
      </div>
      {items.map(item => (
        <GroceryItemRow
          key={item.id}
          item={item}
          showStore={showStore}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
