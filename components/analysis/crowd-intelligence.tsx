"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { CrowdIntelligence as CrowdIntelligenceType } from "@/lib/types"
import { ThumbsUp, ThumbsDown, HelpCircle, Users } from "lucide-react"

interface CrowdIntelligenceProps {
  data: CrowdIntelligenceType
}

export function CrowdIntelligence({ data }: CrowdIntelligenceProps) {
  const [voted, setVoted] = useState<"real" | "fake" | "unsure" | null>(null)
  const [localData, setLocalData] = useState(data)

  const handleVote = (vote: "real" | "fake" | "unsure") => {
    if (voted) return
    setVoted(vote)
    setLocalData((prev) => ({
      ...prev,
      realVotes: vote === "real" ? prev.realVotes + 1 : prev.realVotes,
      fakeVotes: vote === "fake" ? prev.fakeVotes + 1 : prev.fakeVotes,
      unsureVotes: vote === "unsure" ? prev.unsureVotes + 1 : prev.unsureVotes,
      totalVotes: prev.totalVotes + 1,
    }))
  }

  const realPercent = Math.round((localData.realVotes / localData.totalVotes) * 100)
  const fakePercent = Math.round((localData.fakeVotes / localData.totalVotes) * 100)
  const unsurePercent = Math.round((localData.unsureVotes / localData.totalVotes) * 100)

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2">
        <Users className="w-5 h-5" />
        Crowd Intelligence
      </h3>

      <p className="text-sm text-muted-foreground">
        Community opinion from {localData.totalVotes.toLocaleString()} votes
      </p>

      {/* Vote distribution bar */}
      <div className="h-4 rounded-full overflow-hidden flex bg-secondary">
        <div className="bg-[oklch(0.65_0.2_145)] transition-all duration-500" style={{ width: `${realPercent}%` }} />
        <div className="bg-[oklch(0.55_0.22_25)] transition-all duration-500" style={{ width: `${fakePercent}%` }} />
        <div className="bg-[oklch(0.75_0.15_85)] transition-all duration-500" style={{ width: `${unsurePercent}%` }} />
      </div>

      {/* Vote breakdown */}
      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div>
          <p className="font-bold text-[oklch(0.65_0.2_145)]">{realPercent}%</p>
          <p className="text-xs text-muted-foreground">Real</p>
        </div>
        <div>
          <p className="font-bold text-[oklch(0.55_0.22_25)]">{fakePercent}%</p>
          <p className="text-xs text-muted-foreground">Fake</p>
        </div>
        <div>
          <p className="font-bold text-[oklch(0.75_0.15_85)]">{unsurePercent}%</p>
          <p className="text-xs text-muted-foreground">Not Sure</p>
        </div>
      </div>

      {/* Vote buttons */}
      {!voted ? (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1 hover:bg-[oklch(0.65_0.2_145)] hover:text-white hover:border-[oklch(0.65_0.2_145)] bg-transparent"
            onClick={() => handleVote("real")}
          >
            <ThumbsUp className="w-4 h-4" />
            Real
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1 hover:bg-[oklch(0.55_0.22_25)] hover:text-white hover:border-[oklch(0.55_0.22_25)] bg-transparent"
            onClick={() => handleVote("fake")}
          >
            <ThumbsDown className="w-4 h-4" />
            Fake
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1 hover:bg-[oklch(0.75_0.15_85)] hover:text-black hover:border-[oklch(0.75_0.15_85)] bg-transparent"
            onClick={() => handleVote("unsure")}
          >
            <HelpCircle className="w-4 h-4" />
            Unsure
          </Button>
        </div>
      ) : (
        <p className="text-center text-sm text-muted-foreground">
          Thanks for voting! You marked this as <span className="font-medium">{voted}</span>
        </p>
      )}
    </div>
  )
}
