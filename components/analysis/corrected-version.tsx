"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { CorrectedVersion as CorrectedVersionType } from "@/lib/types"
import { Wand2, Copy, Check, ArrowRight } from "lucide-react"

interface CorrectedVersionProps {
  data: CorrectedVersionType
}

export function CorrectedVersion({ data }: CorrectedVersionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(data.corrected)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2">
        <Wand2 className="w-5 h-5" />
        Auto-Corrected Version
      </h3>

      <p className="text-sm text-muted-foreground">AI-generated factual version with sensationalism removed:</p>

      <div className="space-y-3">
        {/* Original */}
        <div className="bg-[oklch(0.25_0.08_25)]/30 border border-[oklch(0.55_0.22_25)]/30 rounded-lg p-3">
          <p className="text-xs text-[oklch(0.55_0.22_25)] font-medium mb-1">Original (Problematic)</p>
          <p className="text-sm line-through text-muted-foreground">{data.original}</p>
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Corrected */}
        <div className="bg-[oklch(0.25_0.06_145)]/30 border border-[oklch(0.65_0.2_145)]/30 rounded-lg p-3">
          <p className="text-xs text-[oklch(0.65_0.2_145)] font-medium mb-1">Corrected (Factual)</p>
          <p className="text-sm">{data.corrected}</p>
        </div>
      </div>

      {/* Changes made */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">Changes made:</p>
        <ul className="space-y-1">
          {data.changes.map((change, index) => (
            <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
              <Check className="w-3 h-3 text-[oklch(0.65_0.2_145)] flex-shrink-0 mt-0.5" />
              {change}
            </li>
          ))}
        </ul>
      </div>

      <Button variant="outline" size="sm" className="w-full gap-2 bg-transparent" onClick={handleCopy}>
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        {copied ? "Copied!" : "Copy Corrected Version"}
      </Button>
    </div>
  )
}
