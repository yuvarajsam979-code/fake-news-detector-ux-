"use client"

import { cn } from "@/lib/utils"
import type { TimelineEvent } from "@/lib/types"
import { Globe, MessageCircle, Share2, AlertTriangle, CheckCircle2 } from "lucide-react"

interface TimelineTrackerProps {
  events: TimelineEvent[]
}

export function TimelineTracker({ events }: TimelineTrackerProps) {
  const getEventConfig = (type: TimelineEvent["type"]) => {
    switch (type) {
      case "origin":
        return { icon: Globe, color: "bg-foreground/20 text-foreground", label: "Origin" }
      case "spread":
        return { icon: Share2, color: "bg-[oklch(0.75_0.15_85)] text-black", label: "Spread" }
      case "viral":
        return { icon: MessageCircle, color: "bg-[oklch(0.55_0.22_25)] text-white", label: "Viral" }
      case "debunked":
        return { icon: AlertTriangle, color: "bg-[oklch(0.55_0.22_25)] text-white", label: "Debunked" }
      case "verified":
        return { icon: CheckCircle2, color: "bg-[oklch(0.65_0.2_145)] text-white", label: "Verified" }
      default:
        return { icon: Globe, color: "bg-secondary text-foreground", label: "Event" }
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-foreground"></span>
        </span>
        Timeline Truth Tracker
      </h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-4">
          {events.map((event, index) => {
            const config = getEventConfig(event.type)
            const EventIcon = config.icon
            return (
              <div key={index} className="relative flex gap-4 pl-0">
                <div
                  className={cn(
                    "relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                    config.color,
                  )}
                >
                  <EventIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 bg-secondary/30 rounded-lg p-3 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <p className="text-sm font-medium">{event.event}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{event.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{event.platform}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
