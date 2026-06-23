export interface Store {
  id: string
  name: string
  color: string | null
  sort_order: number
  created_at: string
}

export interface Category {
  id: string
  name: string
  color: string | null
  sort_order: number
  created_at: string
}

export interface GroceryItem {
  id: string
  name: string
  store_id: string | null
  category_id: string | null
  is_purchased: boolean
  is_archived: boolean
  sort_order: number
  created_at: string
  stores?: { name: string; color: string | null } | null
  categories?: { name: string; color: string | null } | null
}
