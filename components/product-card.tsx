"use client"

import { Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import type { ProductWithLegacyImage } from "@/lib/types"
import Link from "next/link"

interface ProductCardProps {
  product: ProductWithLegacyImage
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart()
  const inWishlist = isInWishlist(product.id.toString())

  const displayImage = product.images && product.images.length > 0
    ? product.images[0]
    : product.image_url || product.image_emoji || product.image

  // Check if it's a URL (http/https) or base64 data
  const isImageUrl = displayImage && (
    displayImage.startsWith('http://') || 
    displayImage.startsWith('https://') || 
    displayImage.startsWith('data:image/')
  )

  return (
    <div className="group relative overflow-hidden rounded-2xl card-premium card-3d-hover fade-in-up">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5" />
      
      <div className="relative space-y-4">
        {/* Product Image Section - Larger and Full Width */}
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative w-full h-64 overflow-hidden rounded-t-2xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900">
            {isImageUrl ? (
              <img 
                src={displayImage} 
                alt={product.name}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl">
                {displayImage || '🎁'}
              </div>
            )}
            {/* Wishlist button overlay */}
            <button
              onClick={(e) => {
                e.preventDefault()
                inWishlist ? removeFromWishlist(product.id.toString()) : addToWishlist(product)
              }}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
                inWishlist
                  ? "bg-accent/90 text-white shadow-lg shadow-accent/50"
                  : "bg-white/80 dark:bg-black/60 hover:bg-accent hover:text-white hover:shadow-lg hover:shadow-accent/50 text-muted-foreground"
              }`}
            >
              <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
            </button>
          </div>
        </Link>

        {/* Product Info Section */}
        <div className="p-6 space-y-4">
          <Link href={`/product/${product.id}`}>
            <div>
              <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">{product.name}</h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ₹{product.price}
              </span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
            </div>
          </Link>

          <Button
            onClick={(e) => {
              e.preventDefault()
              addToCart(product, 1)
            }}
            className="w-full btn-primary shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/50"
          >
            <ShoppingCart size={18} className="mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
