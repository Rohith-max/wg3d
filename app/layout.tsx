import type React from "react"
import type { Metadata } from "next"
import { Poppins, DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import { ThemeProvider } from "@/components/theme-provider"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "WeGift3D - Smart & Custom Gifting Solutions",
  description: "Personalized 3D-printed gifts for every occasion. We don't need an occasion to gift.",
  generator: "v0.app",
  icons: {
    icon: "/WG3D.png",
    shortcut: "/WG3D.png",
    apple: "/WG3D.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${dmSans.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CartProvider>
            <BackgroundRippleEffect />
            <div className="relative z-10">
              {children}
            </div>
            <Analytics />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
