import { useState, useEffect, useCallback } from 'react'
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
  const { loading, addItem, togglePurchased, updateItem, deleteItem, archiveItem, unarchiveItem, clearPurchased, groupedByCategory } = useGroceryItems(activeStoreId)

  const { groups, purchased, archived } = groupedByCategory()
  const [savedExpanded, setSavedExpanded] = useState(false)
  const showStore = activeStoreId === null

  const [defaultStoreId, setDefaultStoreId] = useState<string | null>(null)
  useEffect(() => {
    setDefaultStoreId(activeStoreId)
  }, [activeStoreId])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-faint">Loading...</div>
      </div>
    )
  }

  const totalItems = Object.values(groups).reduce((sum, g) => sum + g.items.length, 0) + purchased.length
  const purchasedCount = purchased.length

  return (
    <div className="pb-40">
      <header className="px-[22px] pt-[14px]">
        <div className="text-[13px] font-semibold text-eyebrow tracking-[0.04em]">
          {new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()} · WEEKLY RUN
        </div>
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-text mt-[3px]">
          My Pantry List
        </h1>
        <p className="text-[14px] text-text-muted mt-1">
          {purchasedCount} of {totalItems} gathered
        </p>
      </header>

      <StoreFilterBar
        stores={stores}
        activeStoreId={activeStoreId}
        onSelect={setActiveStoreId}
      />

      <div className="mt-[14px]">
        {Object.keys(groups).length === 0 && purchased.length === 0 && (
          <div className="mx-[18px] bg-surface rounded-[22px] px-6 py-14 text-center shadow-[0_6px_18px_-8px_rgba(95,75,40,0.25)]">
            <p className="text-text-muted text-[15px]">Your list is empty</p>
            <p className="text-faint text-[13px] mt-1">Add an item below to get started</p>
          </div>
        )}

        {Object.entries(groups).map(([key, { categoryName, categoryColor, items: groupItems }]) => (
          <CategoryGroup
            key={key}
            categoryName={categoryName}
            categoryColor={categoryColor}
            items={groupItems}
            showStore={showStore}
            stores={stores}
            categories={categories}
            onToggle={togglePurchased}
            onUpdate={updateItem}
            onDelete={deleteItem}
            onArchive={archiveItem}
          />
        ))}

        {purchased.length > 0 && (
          <div className="mx-[18px] mb-[14px] bg-surface rounded-[22px] p-[6px_4px_8px] shadow-[0_6px_18px_-8px_rgba(95,75,40,0.25)]">
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <span className="text-[13px] font-semibold text-faint">
                Purchased ({purchased.length})
              </span>
              <button
                onClick={clearPurchased}
                className="text-[13px] font-semibold text-danger transition-colors"
              >
                Clear all
              </button>
            </div>
            {purchased.map(item => (
              <GroceryItemRow
                key={item.id}
                item={item}
                showStore={showStore}
                stores={stores}
                categories={categories}
                onToggle={togglePurchased}
                onUpdate={updateItem}
                onDelete={deleteItem}
                onArchive={archiveItem}
              />
            ))}
          </div>
        )}

        {archived.length > 0 && (
          <div className="mx-[18px] mt-[14px] mb-[14px] bg-surface rounded-[22px] p-[6px_4px_8px] shadow-[0_6px_18px_-8px_rgba(95,75,40,0.25)]">
            <button
              onClick={() => setSavedExpanded(!savedExpanded)}
              className="flex items-center justify-between w-full px-4 pt-3 pb-2"
            >
              <div className="flex items-center gap-[10px]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="text-accent-warm">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                </svg>
                <span className="text-[13px] font-semibold text-faint">
                  Saved for later ({archived.length})
                </span>
              </div>
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                className={`text-faint transition-transform ${savedExpanded ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {savedExpanded && archived.map(item => (
              <GroceryItemRow
                key={item.id}
                item={item}
                showStore={showStore}
                stores={stores}
                categories={categories}
                onToggle={togglePurchased}
                onUpdate={updateItem}
                onDelete={deleteItem}
                onUnarchive={unarchiveItem}
              />
            ))}
          </div>
        )}
      </div>

      <AddItemForm
        stores={stores}
        categories={categories}
        defaultStoreId={defaultStoreId}
        onAdd={addItem}
      />
    </div>
  )
}
