export type ProductBadge = 'Popular' | 'Promoção' | 'Novo' | 'Especial'

export type CustomizationField =
  | {
      type: 'single_choice'
      id: string
      label: string
      required?: boolean
      options: {
        id: string
        label: string
        description?: string
      }[]
    }
  | {
      type: 'dual_choice'
      id: string
      label: string
      firstLabel?: string
      secondLabel?: string
      required?: boolean
      options: {
        id: string
        label: string
      }[]
    }
  | {
      type: 'half_toggle'
      id: string
      label: string
      toggleLabel: string
      firstLabel?: string
      secondLabel?: string
      options: {
        id: string
        label: string
        price: number
      }[]
    }
  | {
      type: 'multi_choice'
      id: string
      label: string
      min?: number
      max?: number
      hint?: string
      options: {
        id: string
        label: string
        description?: string
      }[]
    }

export interface ProductCustomization {
  fields: CustomizationField[]
  allowNotes?: boolean
  notesLabel?: string
  notesPlaceholder?: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  badge?: ProductBadge
  customization?: ProductCustomization
}

export interface Category {
  id: string
  name: string
  description: string
  items: Product[]
}

export interface DashboardMenuItem extends Product {
  available: boolean
}

export interface DashboardCategoryState {
  id: string
  name: string
  description: string
  items: DashboardMenuItem[]
}

export interface RestaurantConfig {
  restaurantName: string
  logoUrl: string
  primaryColor: string
  secondaryColor: string
  categories: Category[]
  contact: {
    whatsapp: string
    address: string
  }
  highlights: string[]
}

export interface CustomizationSelection {
  fields: { label: string; value: string }[]
  notes?: string
  priceAdjustment?: number
}

export interface CartItem {
  lineId: string
  product: Product
  unitPrice: number
  quantity: number
  customization?: CustomizationSelection
}

export interface OrderCustomerInfo {
  name: string
  phone: string
  address: string
  notes: string
}

export type DashboardSection = 'orders' | 'menu' | 'settings'

export type OrderStatus = 'Novo' | 'Em preparo' | 'Finalizado'

export interface DashboardOrder {
  id: string
  customerName: string
  total: number
  status: OrderStatus
  time: string
  items: { name: string; quantity: number; price: number }[]
  notes?: string
  contact: string
}

export interface DashboardSettingsState {
  restaurantName: string
  logoUrl: string
  primaryColor: string
  whatsapp: string
  allowSiteOrders: boolean
}
