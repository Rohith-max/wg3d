"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { ProductWithLegacyImage } from "./types"

interface CartItem {
  product: ProductWithLegacyImage
  quantity: number
}

interface WishlistItem {
  product: ProductWithLegacyImage
}

interface CartContextType {
  cart: CartItem[]
  wishlist: WishlistItem[]
  addToCart: (product: ProductWithLegacyImage, quantity: number) => void
  removeFromCart: (productId: string | number) => void
  updateCartQuantity: (productId: string | number, quantity: number) => void
  addToWishlist: (product: ProductWithLegacyImage) => void
  removeFromWishlist: (productId: string | number) => void
  isInWishlist: (productId: string | number) => boolean
  cartTotal: number
  cartCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])
  const [mounted, setMounted] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    const savedWishlist = localStorage.getItem("wishlist")
    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist))
    setMounted(true)
  }, [])

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  }, [cart, mounted])

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("wishlist", JSON.stringify(wishlist))
    }
  }, [wishlist, mounted])

  const addToCart = (product: ProductWithLegacyImage, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id.toString() === product.id.toString())
      const currentQuantityInCart = existingItem ? existingItem.quantity : 0
      const newTotalQuantity = currentQuantityInCart + quantity
      
      // Check if adding would exceed stock
      if (newTotalQuantity > product.stock_quantity) {
        alert(`Cannot add ${quantity} items. Only ${product.stock_quantity - currentQuantityInCart} more available in stock.`)
        return prevCart
      }
      
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id.toString() === product.id.toString()
            ? { ...item, quantity: newTotalQuantity }
            : item
        )
      }
      return [...prevCart, { product, quantity }]
    })
  }

  const removeFromCart = (productId: string | number) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id.toString() !== productId.toString()))
  }

  const updateCartQuantity = (productId: string | number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart((prevCart) =>
        prevCart.map((item) => {
          if (item.product.id.toString() === productId.toString()) {
            // Check if new quantity exceeds stock
            if (quantity > item.product.stock_quantity) {
              alert(`Cannot set quantity to ${quantity}. Only ${item.product.stock_quantity} available in stock.`)
              return item // Keep current quantity
            }
            return { ...item, quantity }
          }
          return item
        })
      )
    }
  }

  const addToWishlist = (product: ProductWithLegacyImage) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.find((item) => item.product.id.toString() === product.id.toString())) {
        return prevWishlist
      }
      return [...prevWishlist, { product }]
    })
  }

  const removeFromWishlist = (productId: string | number) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.product.id.toString() !== productId.toString())
    )
  }

  const isInWishlist = (productId: string | number) => {
    return wishlist.some((item) => item.product.id.toString() === productId.toString())
  }

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
