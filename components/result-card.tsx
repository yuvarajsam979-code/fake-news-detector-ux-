"use client"

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Brain,
  FileWarning,
  Shield,
  ChevronDown,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { AnalysisResult } from "@/lib/types"
import { useState } from "react"

import { RealityScore } from "@/components/analysis/reality-score"
import { DNAScanner } from "@/components/analysis/dna-scanner"
import { TimelineTracker } from "@/components/analysis/timeline-tracker"
import { EmotionRadar } from "@/components/analysis/emotion-radar"
import { ProofChain } from "@/components/analysis/proof-chain"
import { CrowdIntelligence } from "@/components/analysis/crowd-intelligence"
import { ImpactSimulator } from "@/components/analysis/impact-simulator"
import { CorrectedVersion } from "@/components/analysis/corrected-version"

interface ResultCardProps {
  result: AnalysisResult
}

export function ResultCard({ result }: ResultCardProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [copied, setCopied] = useState(false)

  const getStatusConfig = () => {
    switch (result.verdict) {
      case "verified":
        return {
          icon: CheckCircle2,
          label: "Verified & Authentic",
          bgColor: "bg-[oklch(0.25_0.06_145)]",
          textColor: "text-[oklch(0.65_0.2_145)]",
          borderColor: "border-[oklch(0.65_0.2_145)]",
          badgeClass: "bg-[oklch(0.65_0.2_145)] text-white",
        }
      case "fake":
        return {
          icon: XCircle,
          label: "Fake / Manipulated",
          bgColor: "bg-[oklch(0.25_0.08_25)]",
          textColor: "text-[oklch(0.55_0.22_25)]",
          borderColor: "border-[oklch(0.55_0.22_25)]",
          badgeClass: "bg-[oklch(0.55_0.22_25)] text-white",
        }
      case "suspicious":
        return {
          icon: AlertTriangle,
          label: "Suspicious Content",
          bgColor: "bg-[oklch(0.25_0.05_85)]",
          textColor: "text-[oklch(0.75_0.15_85)]",
          borderColor: "border-[oklch(0.75_0.15_85)]",
          badgeClass: "bg-[oklch(0.75_0.15_85)] text-black",
        }
      default:
        return {
          icon: Shield,
          label: "Analysis Complete",
          bgColor: "bg-secondary",
          textColor: "text-foreground",
          borderColor: "border-border",
          badgeClass: "bg-foreground text-background",
        }
    }
  }

  const config = getStatusConfig()
  const StatusIcon = config.icon

  const copyToClipboard = () => {
    const text = `TruthLens Analysis Result\n\nVerdict: ${config.label}\nReality Score: ${result.realityScore}/100\nConfidence: ${result.confidence}%\n\nSummary: ${result.summary}\n\nKey Findings:\n${result.reasons.map((r) => `• ${r}`).join("\n")}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`rounded-xl border-2 ${config.borderColor} ${config.bgColor} p-6 mt-6 transition-all`}>
      {/* Header with Reality Score */}
      <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
        <RealityScore score={result.realityScore} size="lg" />

        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <StatusIcon className={`w-8 h-8 ${config.textColor}`} />
            <h4 className={`text-xl font-bold ${config.textColor}`}>{config.label}</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-2">Analysis completed in {result.processingTime}s</p>
          <Badge className={config.badgeClass}>{result.confidence}% AI Confidence</Badge>

          {/* Detection Flags */}
          {result.detectionFlags && result.detectionFlags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
              {result.detectionFlags.map((flag, index) => (
                <Badge key={index} variant="outline" className={`${config.borderColor} ${config.textColor}`}>
                  <FileWarning className="w-3 h-3 mr-1" />
                  {flag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-background/50 rounded-lg p-4 mb-6">
        <h5 className="font-semibold mb-2 flex items-center gap-2">
          <Brain className="w-4 h-4" />
          AI Analysis Summary
        </h5>
        <p className={`text-sm ${config.textColor}`}>{result.summary}</p>
      </div>

      <Tabs defaultValue="dna" className="mb-6">
        <TabsList className="grid grid-cols-4 gap-1 bg-background/30 p-1 h-auto">
          <TabsTrigger
            value="dna"
            className="text-xs py-2 data-[state=active]:bg-foreground data-[state=active]:text-background"
          >
            DNA Scan
          </TabsTrigger>
          <TabsTrigger
            value="proof"
            className="text-xs py-2 data-[state=active]:bg-foreground data-[state=active]:text-background"
          >
            ProofChain
          </TabsTrigger>
          <TabsTrigger
            value="emotion"
            className="text-xs py-2 data-[state=active]:bg-foreground data-[state=active]:text-background"
          >
            Emotions
          </TabsTrigger>
          <TabsTrigger
            value="timeline"
            className="text-xs py-2 data-[state=active]:bg-foreground data-[state=active]:text-background"
          >
            Timeline
          </TabsTrigger>
        </TabsList>

        <div className="mt-4 bg-background/30 rounded-lg p-4">
          <TabsContent value="dna" className="m-0">
            <DNAScanner components={result.dnaComponents} />
          </TabsContent>
          <TabsContent value="proof" className="m-0">
            <ProofChain proofChain={result.proofChain} />
          </TabsContent>
          <TabsContent value="emotion" className="m-0">
            <EmotionRadar emotions={result.emotions} />
          </TabsContent>
          <TabsContent value="timeline" className="m-0">
            <TimelineTracker events={result.timeline} />
          </TabsContent>
        </div>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-background/30 rounded-lg p-4">
          <CrowdIntelligence data={result.crowdIntelligence} />
        </div>
        <div className="bg-background/30 rounded-lg p-4">
          <ImpactSimulator impact={result.impactAssessment} verdict={result.verdict} />
        </div>
      </div>

      {result.correctedVersion && (
        <div className="bg-background/30 rounded-lg p-4 mb-6">
          <CorrectedVersion data={result.correctedVersion} />
        </div>
      )}

      {/* Detailed Reasons */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto py-2">
            <span className="font-semibold">Detailed Analysis ({result.reasons.length} findings)</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 mt-2">
          {result.reasons.map((reason, index) => (
            <div key={index} className="flex items-start gap-3 bg-background/30 rounded-lg p-3">
              <div
                className={`w-6 h-6 rounded-full ${config.bgColor} ${config.textColor} flex items-center justify-center text-xs font-bold flex-shrink-0`}
              >
                {index + 1}
              </div>
              <p className="text-sm">{reason}</p>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Sources */}
      {result.sources && result.sources.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border/50">
          <h5 className="font-semibold mb-2 text-sm">Verified Against Sources</h5>
          <div className="flex flex-wrap gap-2">
            {result.sources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs bg-background/50 px-2 py-1 rounded hover:bg-background transition-colors"
              >
                {source.name}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
        <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={copyToClipboard}>
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Report
            </>
          )}
        </Button>
        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
          <ExternalLink className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>
    </div>
  )
}
