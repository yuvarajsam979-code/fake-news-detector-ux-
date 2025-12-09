"use client"

import { useEffect, useState } from "react"
import type { ImpactAssessment } from "@/lib/types"
import { AlertTriangle, TrendingDown, Users, Vote, Heart, Divide } from "lucide-react"

interface ImpactSimulatorProps {
  impact: ImpactAssessment
  verdict: string
}

export function ImpactSimulator({ impact, verdict }: ImpactSimulatorProps) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500)
    return () => clearTimeout(timer)
  }, [])

  if (verdict === "verified") {
    return (
      <div className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Impact Assessment
        </h3>
        <div className="bg-[oklch(0.25_0.06_145)]/30 border border-[oklch(0.65_0.2_145)]/30 rounded-lg p-4 text-center">
          <p className="text-[oklch(0.65_0.2_145)] font-medium">No Negative Impact</p>
          <p className="text-sm text-muted-foreground mt-1">This content is verified and poses no risk</p>
        </div>
      </div>
    )
  }

  const impacts = [
    { key: "panic", label: "Public Panic", icon: AlertTriangle, value: impact.panic },
    { key: "economicLoss", label: "Economic Impact", icon: TrendingDown, value: impact.economicLoss },
    { key: "publicConfusion", label: "Public Confusion", icon: Users, value: impact.publicConfusion },
    { key: "politicalManipulation", label: "Political Manipulation", icon: Vote, value: impact.politicalManipulation },
    { key: "healthRisk", label: "Health Risk", icon: Heart, value: impact.healthRisk },
    { key: "socialDivision", label: "Social Division", icon: Divide, value: impact.socialDivision },
  ]

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-[oklch(0.55_0.22_25)]" />
        Fake News Impact Simulator
      </h3>

      <p className="text-sm text-muted-foreground">If this fake news were believed, possible impacts:</p>

      <div className="grid grid-cols-2 gap-3">
        {impacts.map(({ key, label, icon: ImpactIcon, value }) => (
          <div key={key} className="bg-secondary/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <ImpactIcon className="w-4 h-4 text-[oklch(0.55_0.22_25)]" />
              <span className="text-xs font-medium">{label}</span>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-[oklch(0.55_0.22_25)] transition-all duration-1000 ease-out"
                style={{ width: animated ? `${value}%` : "0%" }}
              />
            </div>
            <p className="text-xs text-[oklch(0.55_0.22_25)] mt-1 font-medium">{value}% risk</p>
          </div>
        ))}
      </div>
    </div>
  )
}
