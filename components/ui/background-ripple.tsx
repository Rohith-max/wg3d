"use client"

import React, { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface BackgroundRippleProps {
  className?: string
  mainCircleSize?: number
  mainCircleOpacity?: number
  numCircles?: number
}

export const BackgroundRipple = ({
  className,
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
}: BackgroundRippleProps) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden",
        className
      )}
    >
      <div className="relative flex h-full w-full items-center justify-center">
        {Array.from({ length: numCircles }, (_, i) => {
          const size = mainCircleSize + i * 70
          const opacity = mainCircleOpacity - i * 0.03
          const animationDelay = `${i * 0.06}s`
          const borderStyle = i === numCircles - 1 ? "dashed" : "solid"

          return (
            <div
              key={i}
              className="absolute animate-ripple rounded-full border border-primary/20"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay,
                borderStyle,
                borderWidth: "1px",
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
