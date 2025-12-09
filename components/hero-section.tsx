"use client"

import { Button } from "@/components/ui/button"
import { Shield, Scan, ArrowDown, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-muted/20 via-background to-background" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoMnY0aC0yem0tNiA2aC0ydi00aDJ2NHptMC02di00aDJ2NGgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Truth Detection</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
            Detect{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Fake Content</span>
              <span className="absolute bottom-2 left-0 right-0 h-3 bg-muted-foreground/20 -rotate-1" />
            </span>{" "}
            in Seconds
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            Analyze news articles, images, videos, audio recordings, and screenshots. Our AI detects manipulation,
            deepfakes, and misinformation with detailed explanations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 h-14 px-8 text-lg">
              <Scan className="w-5 h-5 mr-2" />
              Start Detecting
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-8 text-lg border-border hover:bg-secondary bg-transparent"
            >
              <Shield className="w-5 h-5 mr-2" />
              See How It Works
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to detect</span>
            <ArrowDown className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  )
}
