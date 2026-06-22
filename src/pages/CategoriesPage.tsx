import { useCategories } from '../hooks/useCategories'
import { CategoryList } from '../components/categories/CategoryList'
import { CategoryForm } from '../components/categories/CategoryForm'

export function CategoriesPage() {
  const { categories, loading, addCategory, renameCategory, updateCategoryColor, deleteCategory } = useCategories()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-faint">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <header className="shrink-0 px-[22px] pt-[14px] pb-3 bg-surface-alt">
        <div className="text-[13px] font-semibold text-eyebrow tracking-[0.04em]">AISLE ORDER</div>
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-text mt-[3px]">Categories</h1>
        <p className="text-[14px] text-text-muted mt-1">Organize items by section</p>
      </header>

      <div className="flex-1 overflow-y-auto pb-40">
        <div className="mt-[18px]">
          <CategoryList categories={categories} onRename={renameCategory} onUpdateColor={updateCategoryColor} onDelete={deleteCategory} />
        </div>
      </div>

      <CategoryForm onAdd={addCategory} />
    </div>
  )
}
