import { useStores } from '../hooks/useStores'
import { StoreList } from '../components/stores/StoreList'
import { StoreForm } from '../components/stores/StoreForm'

export function StoresPage() {
  const { stores, loading, addStore, renameStore, deleteStore } = useStores()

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
        <h1 className="text-xl font-bold text-text">Stores</h1>
        <p className="text-sm text-text-muted mt-1">Manage the stores you shop at</p>
      </header>

      <StoreList stores={stores} onRename={renameStore} onDelete={deleteStore} />
      <StoreForm onAdd={addStore} />
    </div>
  )
}
