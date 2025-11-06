"use client"

import { useState } from "react"
import { Upload, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CustomBuilder() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  return (
    <section id="customize" className="py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Preview */}
        <div className="relative fade-in-left">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5 rounded-2xl blur-2xl" />
          <div className="relative bg-gradient-to-br from-white/10 to-white/5 dark:from-black/20 dark:to-black/10 rounded-2xl p-6 border border-white/10 dark:border-white/5 h-80 flex items-center justify-center">
            {uploadedImage ? (
              <img
                src={uploadedImage || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <div className="text-center">
                <div className="text-5xl mb-3">🎨</div>
                <p className="text-muted-foreground text-sm">Your 3D preview will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Right side - Builder */}
        <div className="fade-in-right">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Create Your Custom Gift</h2>
          <p className="text-sm md:text-base text-muted-foreground mb-6">
            Upload your photo or text, and watch it transform into a stunning 3D-printed gift.
          </p>

          <div className="space-y-4">
            {/* Upload area */}
            <div className="border-2 border-dashed border-white/20 dark:border-white/10 rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload size={28} className="mx-auto mb-3 text-primary" />
              <p className="font-medium mb-1 text-sm">Upload your image or text</p>
              <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              <div>
                <label htmlFor="material-select" className="block text-xs font-medium mb-1.5">Material</label>
                <select 
                  id="material-select"
                  className="w-full bg-white/5 dark:bg-black/20 border border-white/10 dark:border-white/5 rounded-lg px-3 py-2 text-sm text-foreground"
                >
                  <option>Resin (Premium)</option>
                  <option>PLA Plastic</option>
                  <option>Nylon</option>
                </select>
              </div>

              <div>
                <label htmlFor="size-select" className="block text-xs font-medium mb-1.5">Size</label>
                <select 
                  id="size-select"
                  className="w-full bg-white/5 dark:bg-black/20 border border-white/10 dark:border-white/5 rounded-lg px-3 py-2 text-sm text-foreground"
                >
                  <option>Small (5cm)</option>
                  <option>Medium (10cm)</option>
                  <option>Large (15cm)</option>
                </select>
              </div>
            </div>

            <Button className="w-full bg-gradient-to-r from-primary to-accent dark:from-primary dark:to-accent hover:shadow-lg hover:shadow-primary/40 text-sm">
              <Wand2 className="mr-2" size={16} />
              Generate 3D Preview
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
