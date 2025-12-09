"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResultCard } from "@/components/result-card"
import { Scan, Link2, Upload, VideoIcon, Loader2, X } from "lucide-react"
import { analyzeContent } from "@/lib/analyzer"
import type { AnalysisResult } from "@/lib/types"

export function VideoDetection() {
  const [inputType, setInputType] = useState<"upload" | "url">("upload")
  const [videoUrl, setVideoUrl] = useState("")
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null)
  const [videoName, setVideoName] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setVideoName(file.name)
      const reader = new FileReader()
      reader.onload = () => {
        setUploadedVideo(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "video/*": [".mp4", ".mov", ".avi", ".webm"] },
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024, // 100MB
  })

  const handleAnalyze = async () => {
    const content = inputType === "upload" ? uploadedVideo : videoUrl
    if (!content) return

    setIsAnalyzing(true)
    setResult(null)

    try {
      const analysisResult = await analyzeContent(content, "video")
      setResult(analysisResult)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearVideo = () => {
    setUploadedVideo(null)
    setVideoName("")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">Video Verification</h3>
        <p className="text-muted-foreground text-sm">
          Upload a video or paste a URL to detect deepfakes, AI-generated content, manipulated footage, or edited
          videos.
        </p>
      </div>

      <Tabs value={inputType} onValueChange={(v) => setInputType(v as "upload" | "url")}>
        <TabsList className="grid grid-cols-2 w-full max-w-xs bg-secondary">
          <TabsTrigger value="upload" className="gap-2">
            <Upload className="w-4 h-4" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="url" className="gap-2">
            <Link2 className="w-4 h-4" />
            Video URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-4">
          {uploadedVideo ? (
            <div className="relative rounded-xl overflow-hidden border border-border bg-input">
              <video src={uploadedVideo} className="w-full h-64 object-contain bg-black" controls />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={clearVideo}>
                <X className="w-4 h-4" />
              </Button>
              <div className="absolute bottom-2 left-2 bg-background/80 px-2 py-1 rounded text-xs">{videoName}</div>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-foreground bg-secondary" : "border-border hover:border-muted-foreground"
              }`}
            >
              <input {...getInputProps()} />
              <VideoIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-2">
                {isDragActive ? "Drop the video here" : "Drag & drop a video, or click to select"}
              </p>
              <p className="text-xs text-muted-foreground">Supports MP4, MOV, AVI, WebM (max 100MB)</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="url" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="video-url">Video URL</Label>
            <Input
              id="video-url"
              type="url"
              placeholder="https://youtube.com/watch?v=... or direct video URL"
              className="bg-input border-border"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Supports YouTube, Vimeo, and direct video links</p>
          </div>
        </TabsContent>
      </Tabs>

      <Button
        onClick={handleAnalyze}
        disabled={isAnalyzing || (inputType === "upload" ? !uploadedVideo : !videoUrl.trim())}
        className="w-full bg-foreground text-background hover:bg-foreground/90 h-12"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing Video...
          </>
        ) : (
          <>
            <Scan className="w-5 h-5 mr-2" />
            Verify Video
          </>
        )}
      </Button>

      {result && <ResultCard result={result} />}
    </div>
  )
}
