"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface RealityScoreProps {
  score: number
  size?: "sm" | "md" | "lg"
}

export function RealityScore({ score, size = "lg" }: RealityScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setAnimatedScore((prev) => {
          if (prev >= score) {
            clearInterval(interval)
            return score
          }
          return prev + 1
        })
      }, 20)
      return () => clearInterval(interval)
    }, 300)
    return () => clearTimeout(timer)
  }, [score])

  const getScoreColor = () => {
    if (score >= 70)
      return {
        ring: "stroke-[oklch(0.65_0.2_145)]",
        text: "text-[oklch(0.65_0.2_145)]",
        glow: "shadow-[0_0_30px_oklch(0.65_0.2_145/0.5)]",
      }
    if (score >= 40)
      return {
        ring: "stroke-[oklch(0.75_0.15_85)]",
        text: "text-[oklch(0.75_0.15_85)]",
        glow: "shadow-[0_0_30px_oklch(0.75_0.15_85/0.5)]",
      }
    return {
      ring: "stroke-[oklch(0.55_0.22_25)]",
      text: "text-[oklch(0.55_0.22_25)]",
      glow: "shadow-[0_0_30px_oklch(0.55_0.22_25/0.5)]",
    }
  }

  const getLabel = () => {
    if (score >= 70) return "Highly Reliable"
    if (score >= 40) return "Questionable"
    return "High Risk / Likely Fake"
  }

  const colors = getScoreColor()
  const dimensions =
    size === "lg" ? { size: 200, stroke: 10 } : size === "md" ? { size: 150, stroke: 8 } : { size: 100, stroke: 6 }
  const radius = (dimensions.size - dimensions.stroke) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (animatedScore / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={cn("relative rounded-full", colors.glow)}
        style={{ width: dimensions.size, height: dimensions.size }}
      >
        {/* Background circle */}
        <svg className="transform -rotate-90" width={dimensions.size} height={dimensions.size}>
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={dimensions.stroke}
            className="text-secondary"
          />
          {/* Animated progress circle */}
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            fill="none"
            strokeWidth={dimensions.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={cn(colors.ring, "transition-all duration-1000 ease-out")}
          />
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={cn(
              "font-bold",
              colors.text,
              size === "lg" ? "text-5xl" : size === "md" ? "text-4xl" : "text-2xl",
            )}
          >
            {animatedScore}
          </span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Reality Score</span>
        </div>
      </div>
      <div className="text-center">
        <p className={cn("font-semibold text-lg", colors.text)}>{getLabel()}</p>
        <p className="text-xs text-muted-foreground">TruthLens Reality Score™</p>
      </div>
    </div>
  )
}
