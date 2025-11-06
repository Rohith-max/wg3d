"use client"

import { useState } from "react"
import { ChevronRight, Gift, Lightbulb, Frame, Key, Award, Smartphone } from "lucide-react"
import Link from "next/link"

const categories = [
  { id: 1, name: "3D Printed Gifts", icon: Gift, color: "from-primary", count: "50+ items" },
  { id: 2, name: "Lamps & Lights", icon: Lightbulb, color: "from-amber-500", count: "30+ items" },
  { id: 3, name: "Frames & Posters", icon: Frame, color: "from-accent", count: "40+ items" },
  { id: 4, name: "Keychains & Tags", icon: Key, color: "from-purple-500", count: "25+ items" },
  { id: 5, name: "Badges & Souvenirs", icon: Award, color: "from-pink-500", count: "35+ items" },
  { id: 6, name: "NFC Smart Gifting", icon: Smartphone, color: "from-blue-500", count: "15+ items" },
]

export default function ProductCategories() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12 fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Shop by Category</h2>
        <p className="text-sm md:text-base text-muted-foreground">Find the perfect gift for every occasion</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <Link href="/shop" key={category.id}>
              <div
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 fade-in-up stagger-${(index % 5) + 1}`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} to-transparent opacity-5 group-hover:opacity-10 transition-opacity dark:opacity-3 dark:group-hover:opacity-8`}
                />

                {/* Card content */}
                <div className="relative p-6 h-32 flex items-center justify-between border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm dark:bg-black/20 dark:border-white/5 group-hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} to-transparent text-white`}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold mb-1">{category.name}</h3>
                      <p className="text-xs text-muted-foreground">{category.count}</p>
                    </div>
                  </div>

                  <ChevronRight 
                    size={20} 
                    className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
                  />
                </div>

                {/* Hover glow effect */}
                {hoveredId === category.id && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl dark:from-primary/8" />
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
