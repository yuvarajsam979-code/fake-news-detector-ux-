"use client"

import {
  Shield,
  Zap,
  Brain,
  Globe,
  Lock,
  BarChart3,
  Fingerprint,
  Eye,
  Sparkles,
  Clock,
  Languages,
  Smartphone,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Multi-Modal AI",
    description: "Analyzes text, images, video, and audio with specialized AI models for each media type.",
  },
  {
    icon: Zap,
    title: "Real-Time Detection",
    description: "Get instant results with our optimized inference engine. Average analysis under 3 seconds.",
  },
  {
    icon: Fingerprint,
    title: "Deepfake Detection",
    description: "Advanced facial analysis and artifact detection to identify manipulated faces and voices.",
  },
  {
    icon: Eye,
    title: "AI Content Recognition",
    description: "Detect AI-generated images, text, and audio using cutting-edge classification models.",
  },
  {
    icon: Globe,
    title: "Cross-Reference Check",
    description: "Automatically verify claims against trusted fact-checking databases and news sources.",
  },
  {
    icon: BarChart3,
    title: "Confidence Scoring",
    description: "Clear percentage-based confidence scores with detailed explanations for every analysis.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your uploads are processed securely and deleted immediately after analysis.",
  },
  {
    icon: Languages,
    title: "Multi-Language",
    description: "Supports 20+ languages including Hindi, Tamil, Telugu, Bengali, and more regional languages.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Works perfectly on budget smartphones with low bandwidth requirements.",
  },
  {
    icon: Clock,
    title: "Analysis History",
    description: "Access your previous verifications and track patterns of misinformation.",
  },
  {
    icon: Shield,
    title: "Source Verification",
    description: "Cross-check news sources and identify known misinformation spreaders.",
  },
  {
    icon: Sparkles,
    title: "AI Personality Modes",
    description: "Choose Expert, Friendly, Fun, or Detective mode for personalized explanations.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Detection Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform combines multiple detection techniques to identify fake content with
            industry-leading accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-border bg-card hover:bg-secondary/50 transition-all hover:border-muted-foreground"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-foreground/10 transition-colors">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
