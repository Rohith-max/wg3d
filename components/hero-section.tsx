"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"

export default function HeroSection() {
  const testimonials = [
    {
      quote: "/WhatsApp Image 2025-11-04 at 23.05.05_7cf496eb.jpg",
      name: "Custom 3D Print",
      title: "WeGift3D Creation",
    },
    {
      quote: "/WhatsApp Image 2025-11-04 at 23.05.05_a51c9058.jpg",
      name: "Personalized Gift",
      title: "WeGift3D Creation",
    },
    {
      quote: "/WhatsApp Image 2025-11-04 at 23.05.06_ae294431.jpg",
      name: "3D Masterpiece",
      title: "WeGift3D Creation",
    },
    {
      quote: "/WhatsApp Image 2025-11-04 at 23.05.06_ccee7403.jpg",
      name: "Unique Design",
      title: "WeGift3D Creation",
    },
  ]

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-12">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 dark:from-primary/3 dark:via-background dark:to-accent/3" />

      <div className="absolute inset-0 overflow-hidden particle-bg">
        <div className="particle top-20 left-10 w-72 h-72 bg-primary/20 dark:bg-primary/10 rounded-full floating" />
        <div
          className="particle top-40 right-10 w-72 h-72 bg-accent/20 dark:bg-accent/10 rounded-full floating-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="particle -bottom-8 left-1/2 w-72 h-72 bg-accent/15 dark:bg-accent/8 rounded-full floating-fast"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center space-y-6">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-white/60 dark:bg-black/40 border border-white/40 dark:border-white/10 rounded-full fade-in backdrop-blur-xl hover:bg-white/70 dark:hover:bg-black/50 transition-all duration-300">
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-medium tracking-wide">Welcome to the future of gifting</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 fade-in-up stagger-1 bg-gradient-to-r from-foreground via-foreground to-primary/80 bg-clip-text text-transparent leading-tight sm:leading-tight md:leading-tight px-6 sm:px-4 break-words whitespace-normal max-w-full">
          We don't need an occasion to gift
        </h1>

        <p className="text-base md:text-lg text-muted-foreground mb-6 text-balance fade-in-up stagger-2 max-w-2xl mx-auto font-normal px-4">
          Personalized. 3D-Printed. Uniquely Yours.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center fade-in-up stagger-3">
          <Link href="/shop">
            <Button
              size="lg"
              className="btn-primary shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 min-w-[160px]"
            >
              Shop Now
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
          <Link href="/customize">
            <Button size="lg" className="btn-outline min-w-[160px]">
              Build Your Own
            </Button>
          </Link>
        </div>

        {/* Infinite Moving Cards Showcase */}
        <div className="mt-16 fade-in-up stagger-4">
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="fast"
            pauseOnHover={true}
            className="py-8"
          />
        </div>
      </div>
    </section>
  )
}
