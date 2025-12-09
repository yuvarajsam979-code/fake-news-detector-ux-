"use client"
import type { ProofChain as ProofChainType } from "@/lib/types"
import { CheckCircle2, XCircle, ExternalLink, FileText, Globe, Video, ImageIcon } from "lucide-react"

interface ProofChainProps {
  proofChain: ProofChainType
}

export function ProofChain({ proofChain }: ProofChainProps) {
  const getIcon = (type: string) => {
    if (type.toLowerCase().includes("article")) return FileText
    if (type.toLowerCase().includes("video")) return Video
    if (type.toLowerCase().includes("image")) return ImageIcon
    return Globe
  }

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2">
        <span className="w-5 h-5 rounded bg-foreground text-background flex items-center justify-center text-xs font-bold">
          P
        </span>
        ProofChain™ Verification
      </h3>

      {proofChain.supporting.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium flex items-center gap-2 text-[oklch(0.65_0.2_145)]">
            <CheckCircle2 className="w-4 h-4" />
            Supporting Evidence ({proofChain.supporting.length})
          </h4>
          <div className="space-y-2">
            {proofChain.supporting.map((proof, index) => {
              const ProofIcon = getIcon(proof.type)
              return (
                <div
                  key={index}
                  className="bg-[oklch(0.25_0.06_145)]/30 border border-[oklch(0.65_0.2_145)]/30 rounded-lg p-3 flex items-start gap-3"
                >
                  <ProofIcon className="w-4 h-4 text-[oklch(0.65_0.2_145)] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{proof.type}</span>
                      <span className="text-xs text-[oklch(0.65_0.2_145)]">{proof.credibility}% credible</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{proof.description}</p>
                  </div>
                  {proof.url && (
                    <a
                      href={proof.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {proofChain.contradicting.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium flex items-center gap-2 text-[oklch(0.55_0.22_25)]">
            <XCircle className="w-4 h-4" />
            Contradicting Evidence ({proofChain.contradicting.length})
          </h4>
          <div className="space-y-2">
            {proofChain.contradicting.map((proof, index) => {
              const ProofIcon = getIcon(proof.type)
              return (
                <div
                  key={index}
                  className="bg-[oklch(0.25_0.08_25)]/30 border border-[oklch(0.55_0.22_25)]/30 rounded-lg p-3 flex items-start gap-3"
                >
                  <ProofIcon className="w-4 h-4 text-[oklch(0.55_0.22_25)] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{proof.type}</span>
                      <span className="text-xs text-[oklch(0.55_0.22_25)]">{proof.credibility}% credible</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{proof.description}</p>
                  </div>
                  {proof.url && (
                    <a
                      href={proof.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
