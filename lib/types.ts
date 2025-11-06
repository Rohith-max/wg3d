// =============================================
// DATABASE TYPES (matching Supabase schema)
// =============================================

export interface CustomizationField {
  name: string
  type: 'text' | 'textarea' | 'number' | 'select' | 'color' | 'image' | 'url'
  label: string
  required: boolean
  options?: string[]
  maxLength?: number
  min?: number
  max?: number
}

export interface CustomizationOptions {
  fields: CustomizationField[]
}

export interface Address {
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
}

export interface Product {
  id: string // UUID from database
  name: string
  description: string
  price: number
  image_url?: string
  image_emoji?: string
  images?: string[] // Array of image URLs
  category: string
  rating: number
  stock_quantity: number
  is_active: boolean
  is_customizable: boolean
  customization_options?: CustomizationOptions
  tags?: string[]
  created_at?: string
  updated_at?: string
}

// Legacy support for existing code using image property
export interface ProductWithLegacyImage extends Product {
  image: string // For backwards compatibility
}

export interface Customer {
  id: string
  email: string
  full_name?: string
  phone?: string
  address?: Address
  created_at?: string
  updated_at?: string
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface Order {
  id: string
  customer_id?: string
  customer_email: string
  customer_name?: string
  customer_phone?: string
  shipping_address: Address
  billing_address?: Address
  
  subtotal: number
  shipping_cost: number
  tax: number
  total: number
  
  status: OrderStatus
  payment_status: PaymentStatus
  payment_method?: string
  
  notes?: string
  tracking_number?: string
  
  created_at?: string
  updated_at?: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id?: string
  
  product_name: string
  product_image?: string
  quantity: number
  unit_price: number
  total_price: number
  
  customization_data?: Record<string, any>
  
  created_at?: string
}

export interface OrderWithItems extends Order {
  items?: OrderItem[]
  order_items?: OrderItem[] // For Supabase queries
}

// =============================================
// FRONTEND TYPES
// =============================================

export interface CartItem {
  product: Product | ProductWithLegacyImage
  quantity: number
  customization?: Record<string, any>
}

export interface WishlistItem {
  product: Product | ProductWithLegacyImage
}

// =============================================
// API REQUEST/RESPONSE TYPES
// =============================================

export interface CreateOrderRequest {
  customer: {
    email: string
    name: string
    phone?: string
  }
  shipping_address: Address
  billing_address?: Address
  items: Array<{
    product_id: string
    quantity: number
    customization?: Record<string, any>
  }>
  payment_method?: string
  notes?: string
}

export interface UpdateProductRequest {
  name?: string
  description?: string
  price?: number
  image_url?: string
  image_emoji?: string
  category?: string
  stock_quantity?: number
  is_active?: boolean
  is_customizable?: boolean
  customization_options?: CustomizationOptions
  tags?: string[]
}

export interface UpdateOrderRequest {
  status?: OrderStatus
  payment_status?: PaymentStatus
  tracking_number?: string
  notes?: string
}
