import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DetectionHub } from "@/components/detection-hub"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <DetectionHub />
      <FeaturesSection />
      <StatsSection />
      <HowItWorks />
      <Footer />
    </main>
  )
}
