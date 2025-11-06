"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"
import { fetchProductById } from "@/lib/api"
import type { ProductWithLegacyImage } from "@/lib/types"
import { 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  Star,
  ChevronLeft,
  ChevronRight,
  Package,
  Truck,
  Shield
} from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart()
  
  const [product, setProduct] = useState<ProductWithLegacyImage | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  const productId = params.id as string
  const inWishlist = product ? isInWishlist(product.id) : false

  useEffect(() => {
    loadProduct()
  }, [productId])

  const loadProduct = async () => {
    setLoading(true)
    const data = await fetchProductById(productId)
    setProduct(data)
    setLoading(false)
  }

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity)
      // Optional: Show a toast notification
      alert(`Added ${quantity} ${product.name}(s) to cart!`)
    }
  }

  const handleToggleWishlist = () => {
    if (product) {
      if (inWishlist) {
        removeFromWishlist(product.id)
      } else {
        addToWishlist(product)
      }
    }
  }

  const nextImage = () => {
    if (product?.images && product.images.length > 0) {
      setSelectedImageIndex((prev) => 
        prev === product.images!.length - 1 ? 0 : prev + 1
      )
    }
  }

  const prevImage = () => {
    if (product?.images && product.images.length > 0) {
      setSelectedImageIndex((prev) => 
        prev === 0 ? product.images!.length - 1 : prev - 1
      )
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 px-4 max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground">Loading product...</p>
          </div>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 px-4 max-w-7xl mx-auto">
          <div className="text-center py-20">
            <Package size={64} className="mx-auto mb-4 text-muted-foreground opacity-50" />
            <h1 className="text-3xl font-bold mb-2">Product not found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist</p>
            <Link href="/shop">
              <Button>Back to Shop</Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const images = product.images && product.images.length > 0 
    ? product.images 
    : product.image_url 
    ? [product.image_url]
    : []

  const displayImage = images.length > 0 
    ? images[selectedImageIndex]
    : product.image_emoji || product.image

  const hasMultipleImages = images.length > 1

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-4 max-w-7xl mx-auto pb-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-primary">Shop</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <Card className="relative aspect-square overflow-hidden bg-muted flex items-center justify-center">
              {images.length > 0 ? (
                <>
                  <img
                    src={displayImage}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain"
                  />
                  {hasMultipleImages && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition"
                        aria-label="Next image"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-9xl">
                  {displayImage}
                </div>
              )}
            </Card>

            {/* Thumbnail Gallery */}
            {hasMultipleImages && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition flex items-center justify-center bg-gray-100 dark:bg-gray-800 ${
                      selectedImageIndex === index
                        ? "border-primary"
                        : "border-transparent hover:border-muted-foreground"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-2">{product.category}</Badge>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">(128 reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  ₹{product.price.toFixed(2)}
                </span>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock_quantity > 0 ? (
                  <Badge variant="default" className="bg-green-500">
                    In Stock ({product.stock_quantity} available)
                  </Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-bold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="border-t pt-6">
              <label className="block text-sm font-semibold mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-semibold transition"
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-semibold transition"
                  disabled={quantity >= product.stock_quantity}
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className="flex-1 h-12 text-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg"
              >
                <ShoppingCart size={20} className="mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleToggleWishlist}
                variant="outline"
                className="h-12 px-6"
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
              </Button>
            </div>

            {/* Features */}
            <div className="border-t pt-6 space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Truck size={20} className="text-primary" />
                <span>Free shipping on orders over ₹500</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Shield size={20} className="text-primary" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Package size={20} className="text-primary" />
                <span>Secure packaging and fast delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Product Details</h3>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Category:</dt>
                <dd className="font-semibold">{product.category}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">SKU:</dt>
                <dd className="font-mono text-sm">{product.id.substring(0, 8)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Customizable:</dt>
                <dd className="font-semibold">{product.is_customizable ? "Yes" : "No"}</dd>
              </div>
              {product.tags && product.tags.length > 0 && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Tags:</dt>
                  <dd className="flex gap-1 flex-wrap">
                    {product.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary">{tag}</Badge>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Shipping & Returns</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>• Standard shipping: 5-7 business days</p>
              <p>• Express shipping: 2-3 business days</p>
              <p>• Free returns within 30 days</p>
              <p>• Easy refund process</p>
            </div>
          </Card>
        </div>
      </div>
      <Footer />
    </main>
  )
}
