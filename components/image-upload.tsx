"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { X, Upload, Image as ImageIcon } from "lucide-react"

interface ImageUploadProps {
  images: string[]
  onChange: (images: string[]) => void
  maxImages?: number
}

export default function ImageUpload({ images, onChange, maxImages = 5 }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setUploading(true)
    const newImages: string[] = []

    for (const file of files) {
      if (images.length + newImages.length >= maxImages) break
      
      // Convert to base64 for demo (in production, upload to Supabase Storage)
      const reader = new FileReader()
      reader.onloadend = () => {
        newImages.push(reader.result as string)
        if (newImages.length === files.length || images.length + newImages.length >= maxImages) {
          onChange([...images, ...newImages])
          setUploading(false)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index))
  }

  const handleUrlInput = () => {
    const url = prompt("Enter image URL:")
    if (url && url.trim()) {
      onChange([...images, url.trim()])
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || images.length >= maxImages}
        >
          <Upload size={16} className="mr-2" />
          {uploading ? "Uploading..." : "Upload Image"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleUrlInput}
          disabled={images.length >= maxImages}
        >
          <ImageIcon size={16} className="mr-2" />
          Add URL
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Upload product images"
        />
      </div>

      {images.length < maxImages && (
        <p className="text-sm text-muted-foreground">
          {images.length} of {maxImages} images uploaded
        </p>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border">
              <img
                src={img}
                alt={`Product ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute top-2 right-2 p-1 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                aria-label="Remove image"
              >
                <X size={16} />
              </button>
              {index === 0 && (
                <div className="absolute bottom-2 left-2 px-2 py-1 bg-primary text-white text-xs rounded">
                  Main
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
