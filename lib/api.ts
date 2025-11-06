import type { Product, ProductWithLegacyImage } from './types'

/**
 * Fetch all active products from the API
 */
export async function fetchProducts(category?: string): Promise<ProductWithLegacyImage[]> {
  try {
    const url = category && category !== 'all' 
      ? `/api/products?category=${encodeURIComponent(category)}`
      : '/api/products'
    
    const res = await fetch(url, { cache: 'no-store' })
    
    if (!res.ok) {
      throw new Error('Failed to fetch products')
    }
    
    const data = await res.json()
    
    // Transform database products to include legacy 'image' field
    return (data.products || []).map((product: Product) => ({
      ...product,
      image: product.image_emoji || product.image_url || '📦'
    }))
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id: string): Promise<ProductWithLegacyImage | null> {
  try {
    const res = await fetch(`/api/products/${id}`, { cache: 'no-store' })
    
    if (!res.ok) {
      return null
    }
    
    const data = await res.json()
    const product = data.product
    
    return {
      ...product,
      image: product.image_emoji || product.image_url || '📦'
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

/**
 * Get unique categories from products
 */
export async function fetchCategories(): Promise<string[]> {
  try {
    const products = await fetchProducts()
    const categories = new Set(products.map(p => p.category))
    return Array.from(categories).sort()
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

/**
 * Create a new order
 */
export async function createOrder(orderData: {
  customer: {
    email: string
    name: string
    phone?: string
  }
  shipping_address: {
    line1: string
    line2?: string
    city: string
    state: string
    zip: string
    country: string
  }
  items: Array<{
    product_id: string
    quantity: number
    customization?: Record<string, any>
  }>
  payment_method?: string
  notes?: string
}) {
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    })

    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.error || 'Failed to create order')
    }

    return await res.json()
  } catch (error) {
    console.error('Error creating order:', error)
    throw error
  }
}
