"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import type { DNAComponent } from "@/lib/types"

interface DNAScannerProps {
  components: DNAComponent[]
}

export function DNAScanner({ components }: DNAScannerProps) {
  const [animatedComponents, setAnimatedComponents] = useState<DNAComponent[]>(
    components.map((c) => ({ ...c, score: 0 })),
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedComponents(components)
    }, 500)
    return () => clearTimeout(timer)
  }, [components])

  const getScoreColor = (score: number) => {
    if (score >= 70) return { bg: "bg-[oklch(0.65_0.2_145)]", text: "text-[oklch(0.65_0.2_145)]" }
    if (score >= 40) return { bg: "bg-[oklch(0.75_0.15_85)]", text: "text-[oklch(0.75_0.15_85)]" }
    return { bg: "bg-[oklch(0.55_0.22_25)]", text: "text-[oklch(0.55_0.22_25)]" }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="relative w-6 h-6">
          <div className="absolute inset-0 flex flex-col gap-0.5">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-1 bg-foreground/30 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
          </div>
        </div>
        <h3 className="font-bold text-lg">News DNA Scanner™</h3>
      </div>

      <div className="space-y-3">
        {animatedComponents.map((component, index) => {
          const colors = getScoreColor(component.score)
          return (
            <div key={index} className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{component.name}</span>
                <span className={cn("font-bold text-lg", colors.text)}>{component.score}%</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden mb-2">
                <div
                  className={cn("h-full rounded-full transition-all duration-1000 ease-out", colors.bg)}
                  style={{ width: `${component.score}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{component.details}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
