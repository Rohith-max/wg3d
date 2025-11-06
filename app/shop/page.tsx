"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { useState, useEffect } from "react"
import { fetchProducts, fetchCategories } from "@/lib/api"
import type { ProductWithLegacyImage } from "@/lib/types"

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [products, setProducts] = useState<ProductWithLegacyImage[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories()
      ])
      setProducts(productsData)
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error loading shop data:', error)
    }
    setLoading(false)
  }

  const filteredProducts = selectedCategory 
    ? products.filter((p) => p.category === selectedCategory) 
    : products

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 fade-in-up">Shop All Products</h1>
        <p className="text-lg text-muted-foreground mb-12 fade-in-up stagger-1">
          Browse our complete collection of personalized gifts
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 fade-in-up stagger-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition ${
              selectedCategory === null
                ? "bg-primary text-primary-foreground"
                : "bg-white/10 dark:bg-black/20 hover:bg-white/20 dark:hover:bg-white/10 text-foreground"
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/10 dark:bg-black/20 hover:bg-white/20 dark:hover:bg-white/10 text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No products found</p>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className={`fade-in-up stagger-${(index % 3) + 1}`}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </main>
  )
}
