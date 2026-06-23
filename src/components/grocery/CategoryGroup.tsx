import type { GroceryItem, Store, Category } from '../../types'
import { GroceryItemRow } from './GroceryItemRow'
import { getCategoryColor } from '../../lib/categoryColors'

interface Props {
  categoryName: string
  categoryColor: string | null
  items: GroceryItem[]
  showStore: boolean
  stores: Store[]
  categories: Category[]
  onToggle: (id: string) => void
  onUpdate: (id: string, updates: { name?: string; store_id?: string | null; category_id?: string | null }) => void
  onDelete: (id: string) => void
  onArchive?: (id: string) => void
}

export function CategoryGroup({ categoryName, categoryColor, items, showStore, stores, categories, onToggle, onUpdate, onDelete, onArchive }: Props) {
  if (items.length === 0) return null

  const dotColor = categoryColor || getCategoryColor(categoryName)

  return (
    <div className="mx-[18px] mb-[14px] bg-surface rounded-[22px] p-[6px_4px_8px] shadow-[0_6px_18px_-8px_rgba(95,75,40,0.25)]">
      <div className="flex items-center gap-[10px] px-4 pt-3 pb-2">
        <div className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: dotColor }} />
        <span className="flex-1 text-[16px] font-bold text-text">{categoryName}</span>
        <span className="text-[13px] text-faint">{items.length}</span>
      </div>
      {items.map(item => (
        <GroceryItemRow
          key={item.id}
          item={item}
          showStore={showStore}
          stores={stores}
          categories={categories}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onArchive={onArchive}
        />
      ))}
    </div>
  )
}
