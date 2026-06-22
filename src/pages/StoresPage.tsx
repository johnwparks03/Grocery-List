import { useStores } from '../hooks/useStores'
import { StoreList } from '../components/stores/StoreList'
import { StoreForm } from '../components/stores/StoreForm'

export function StoresPage() {
  const { stores, loading, addStore, renameStore, updateStoreColor, deleteStore } = useStores()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-faint">Loading...</div>
      </div>
    )
  }

  return (
    <div className="pb-40">
      <header className="px-[22px] pt-[14px]">
        <div className="text-[13px] font-semibold text-eyebrow tracking-[0.04em]">WHERE YOU SHOP</div>
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-text mt-[3px]">Stores</h1>
        <p className="text-[14px] text-text-muted mt-1">Manage the stores you shop at</p>
      </header>

      <div className="mt-[18px]">
        <StoreList stores={stores} onRename={renameStore} onUpdateColor={updateStoreColor} onDelete={deleteStore} />
      </div>

      <StoreForm onAdd={addStore} />
    </div>
  )
}
