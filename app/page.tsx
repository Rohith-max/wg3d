"use client"

import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import ProductCategories from "@/components/product-categories"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProductCategories />
      <AboutSection />
      <Footer />
    </main>
  )
}
