"use client"

import { Upload, Cpu, FileSearch, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Content",
    description: "Upload any image, video, audio, or paste text/URL you want to verify.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    description: "Our multi-modal AI processes your content using specialized detection models.",
  },
  {
    icon: FileSearch,
    step: "03",
    title: "Cross-Reference",
    description: "Content is verified against trusted sources, fact-check databases, and patterns.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Get Results",
    description: "Receive a detailed report with verdict, confidence score, and explanations.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four simple steps to verify any content and protect yourself from misinformation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative p-6 rounded-xl border border-border bg-card group hover:border-muted-foreground transition-colors"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-6 px-3 py-1 bg-foreground text-background text-sm font-bold rounded">
                  Step {step.step}
                </div>

                <div className="flex items-start gap-4 mt-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {/* Connector Line (hidden on mobile) */}
                {index < steps.length - 1 && index % 2 === 0 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t border-dashed border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
