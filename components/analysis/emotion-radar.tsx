"use client"

import { useEffect, useState } from "react"
import type { EmotionAnalysis } from "@/lib/types"

interface EmotionRadarProps {
  emotions: EmotionAnalysis
}

export function EmotionRadar({ emotions }: EmotionRadarProps) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const emotionLabels = [
    { key: "fear", label: "Fear", angle: 0 },
    { key: "anger", label: "Anger", angle: 60 },
    { key: "shock", label: "Shock", angle: 120 },
    { key: "hope", label: "Hope", angle: 180 },
    { key: "suspicion", label: "Suspicion", angle: 240 },
    { key: "urgency", label: "Urgency", angle: 300 },
  ]

  const size = 200
  const center = size / 2
  const maxRadius = 80

  const getPointCoordinates = (angle: number, value: number) => {
    const radian = (angle - 90) * (Math.PI / 180)
    const radius = animated ? (value / 100) * maxRadius : 0
    return {
      x: center + radius * Math.cos(radian),
      y: center + radius * Math.sin(radian),
    }
  }

  const getLabelCoordinates = (angle: number) => {
    const radian = (angle - 90) * (Math.PI / 180)
    const radius = maxRadius + 25
    return {
      x: center + radius * Math.cos(radian),
      y: center + radius * Math.sin(radian),
    }
  }

  const points = emotionLabels
    .map(({ key, angle }) => {
      const value = emotions[key as keyof EmotionAnalysis]
      const coords = getPointCoordinates(angle, value)
      return `${coords.x},${coords.y}`
    })
    .join(" ")

  const avgScore = Math.round(Object.values(emotions).reduce((a, b) => a + b, 0) / Object.values(emotions).length)

  const getOverallTone = () => {
    if (avgScore < 30) return { label: "Balanced/Neutral", color: "text-[oklch(0.65_0.2_145)]" }
    if (avgScore < 50) return { label: "Slightly Biased", color: "text-[oklch(0.75_0.15_85)]" }
    return { label: "High Emotional Manipulation", color: "text-[oklch(0.55_0.22_25)]" }
  }

  const tone = getOverallTone()

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg">Emotion Bias Radar</h3>

      <div className="flex flex-col items-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Background circles */}
          {[20, 40, 60, 80].map((r) => (
            <circle
              key={r}
              cx={center}
              cy={center}
              r={(r / 100) * maxRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-border"
            />
          ))}

          {/* Axis lines */}
          {emotionLabels.map(({ angle }) => {
            const end = getPointCoordinates(angle, 100)
            return (
              <line
                key={angle}
                x1={center}
                y1={center}
                x2={end.x}
                y2={end.y}
                stroke="currentColor"
                strokeWidth="1"
                className="text-border"
              />
            )
          })}

          {/* Data polygon */}
          <polygon
            points={points}
            fill="oklch(0.55 0.22 25 / 0.3)"
            stroke="oklch(0.55 0.22 25)"
            strokeWidth="2"
            className="transition-all duration-1000 ease-out"
          />

          {/* Data points */}
          {emotionLabels.map(({ key, angle }) => {
            const value = emotions[key as keyof EmotionAnalysis]
            const coords = getPointCoordinates(angle, value)
            return (
              <circle
                key={key}
                cx={coords.x}
                cy={coords.y}
                r="4"
                fill="oklch(0.55 0.22 25)"
                className="transition-all duration-1000 ease-out"
              />
            )
          })}

          {/* Labels */}
          {emotionLabels.map(({ key, label, angle }) => {
            const coords = getLabelCoordinates(angle)
            const value = emotions[key as keyof EmotionAnalysis]
            return (
              <text
                key={key}
                x={coords.x}
                y={coords.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-muted-foreground"
              >
                {label} ({value}%)
              </text>
            )
          })}
        </svg>

        <div className="text-center mt-4">
          <p className={`font-semibold ${tone.color}`}>{tone.label}</p>
          <p className="text-xs text-muted-foreground">Average emotional intensity: {avgScore}%</p>
        </div>
      </div>
    </div>
  )
}
