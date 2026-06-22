import { useState, useEffect } from 'react'
import { useStores } from '../hooks/useStores'
import { useCategories } from '../hooks/useCategories'
import { useGroceryItems } from '../hooks/useGroceryItems'
import { StoreFilterBar } from '../components/grocery/StoreFilterBar'
import { CategoryGroup } from '../components/grocery/CategoryGroup'
import { GroceryItemRow } from '../components/grocery/GroceryItemRow'
import { AddItemForm } from '../components/grocery/AddItemForm'

export function GroceryListPage() {
  const [activeStoreId, setActiveStoreId] = useState<string | null>(null)
  const { stores } = useStores()
  const { categories } = useCategories()
  const { loading, addItem, togglePurchased, deleteItem, clearPurchased, groupedByCategory } = useGroceryItems(activeStoreId)

  const { groups, purchased } = groupedByCategory()
  const showStore = activeStoreId === null

  const [defaultStoreId, setDefaultStoreId] = useState<string | null>(null)
  useEffect(() => {
    setDefaultStoreId(activeStoreId)
  }, [activeStoreId])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-text-muted">Loading...</div>
      </div>
    )
  }

  return (
    <div className="pb-36">
      <header className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-text">Grocery List</h1>
      </header>

      <StoreFilterBar
        stores={stores}
        activeStoreId={activeStoreId}
        onSelect={setActiveStoreId}
      />

      {Object.keys(groups).length === 0 && purchased.length === 0 && (
        <div className="px-4 py-12 text-center text-text-muted">
          Your list is empty — add an item below!
        </div>
      )}

      {Object.entries(groups).map(([key, { categoryName, items: groupItems }]) => (
        <CategoryGroup
          key={key}
          categoryName={categoryName}
          items={groupItems}
          showStore={showStore}
          onToggle={togglePurchased}
          onDelete={deleteItem}
        />
      ))}

      {purchased.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between px-4 py-2 bg-surface-alt">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Purchased ({purchased.length})
            </span>
            <button
              onClick={clearPurchased}
              className="text-xs font-medium text-danger hover:text-danger-dark transition-colors"
            >
              Clear all
            </button>
          </div>
          {purchased.map(item => (
            <GroceryItemRow
              key={item.id}
              item={item}
              showStore={showStore}
              onToggle={togglePurchased}
              onDelete={deleteItem}
            />
          ))}
        </div>
      )}

      <AddItemForm
        stores={stores}
        categories={categories}
        defaultStoreId={defaultStoreId}
        onAdd={addItem}
      />
    </div>
  )
}
