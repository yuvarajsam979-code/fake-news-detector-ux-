"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TextDetection } from "@/components/detectors/text-detection"
import { ImageDetection } from "@/components/detectors/image-detection"
import { VideoDetection } from "@/components/detectors/video-detection"
import { AudioDetection } from "@/components/detectors/audio-detection"
import { FileText, ImageIcon, Video, Mic } from "lucide-react"

const detectionTypes = [
  { id: "text", label: "Text/News", icon: FileText, description: "Articles, claims, social posts" },
  { id: "image", label: "Images", icon: ImageIcon, description: "Photos, screenshots, graphics" },
  { id: "video", label: "Videos", icon: Video, description: "Clips, deepfakes, manipulated" },
  { id: "audio", label: "Audio", icon: Mic, description: "Voice, recordings, AI-generated" },
]

export function DetectionHub() {
  const [activeTab, setActiveTab] = useState("text")

  return (
    <section id="detect" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Detection Hub</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose what you want to verify. Our AI will analyze and provide detailed results.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-transparent h-auto p-0 mb-8">
            {detectionTypes.map((type) => (
              <TabsTrigger
                key={type.id}
                value={type.id}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-background data-[state=active]:bg-secondary data-[state=active]:border-foreground/30 transition-all"
              >
                <type.icon className="w-6 h-6" />
                <span className="font-medium">{type.label}</span>
                <span className="text-xs text-muted-foreground hidden md:block">{type.description}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="bg-background rounded-2xl border border-border p-6 md:p-8">
            <TabsContent value="text" className="m-0">
              <TextDetection />
            </TabsContent>
            <TabsContent value="image" className="m-0">
              <ImageDetection />
            </TabsContent>
            <TabsContent value="video" className="m-0">
              <VideoDetection />
            </TabsContent>
            <TabsContent value="audio" className="m-0">
              <AudioDetection />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
