import { useCategories } from '../hooks/useCategories'
import { CategoryList } from '../components/categories/CategoryList'
import { CategoryForm } from '../components/categories/CategoryForm'

export function CategoriesPage() {
  const { categories, loading, addCategory, renameCategory, deleteCategory } = useCategories()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-text-muted">Loading...</div>
      </div>
    )
  }

  return (
    <div>
      <header className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-text">Categories</h1>
        <p className="text-sm text-text-muted mt-1">Organize items by section</p>
      </header>

      <CategoryList categories={categories} onRename={renameCategory} onDelete={deleteCategory} />
      <CategoryForm onAdd={addCategory} />
    </div>
  )
}
