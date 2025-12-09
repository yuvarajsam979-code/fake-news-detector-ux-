"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResultCard } from "@/components/result-card"
import { Scan, Link2, Upload, Mic, Loader2, X, Music } from "lucide-react"
import { analyzeContent } from "@/lib/analyzer"
import type { AnalysisResult } from "@/lib/types"

export function AudioDetection() {
  const [inputType, setInputType] = useState<"upload" | "url">("upload")
  const [audioUrl, setAudioUrl] = useState("")
  const [uploadedAudio, setUploadedAudio] = useState<string | null>(null)
  const [audioName, setAudioName] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setAudioName(file.name)
      const reader = new FileReader()
      reader.onload = () => {
        setUploadedAudio(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "audio/*": [".mp3", ".wav", ".m4a", ".ogg", ".aac"] },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024, // 50MB
  })

  const handleAnalyze = async () => {
    const content = inputType === "upload" ? uploadedAudio : audioUrl
    if (!content) return

    setIsAnalyzing(true)
    setResult(null)

    try {
      const analysisResult = await analyzeContent(content, "audio")
      setResult(analysisResult)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearAudio = () => {
    setUploadedAudio(null)
    setAudioName("")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">Audio Verification</h3>
        <p className="text-muted-foreground text-sm">
          Upload audio files or voice recordings to detect AI-generated voices, cloned speech, or manipulated audio.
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
            Audio URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-4">
          {uploadedAudio ? (
            <div className="relative rounded-xl border border-border bg-input p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center">
                  <Music className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium truncate">{audioName}</p>
                  <audio src={uploadedAudio} controls className="w-full mt-2" />
                </div>
                <Button variant="ghost" size="icon" onClick={clearAudio}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-foreground bg-secondary" : "border-border hover:border-muted-foreground"
              }`}
            >
              <input {...getInputProps()} />
              <Mic className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-2">
                {isDragActive ? "Drop the audio file here" : "Drag & drop an audio file, or click to select"}
              </p>
              <p className="text-xs text-muted-foreground">Supports MP3, WAV, M4A, OGG, AAC (max 50MB)</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="url" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="audio-url">Audio URL</Label>
            <Input
              id="audio-url"
              type="url"
              placeholder="https://example.com/audio.mp3"
              className="bg-input border-border"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
            />
          </div>
        </TabsContent>
      </Tabs>

      <Button
        onClick={handleAnalyze}
        disabled={isAnalyzing || (inputType === "upload" ? !uploadedAudio : !audioUrl.trim())}
        className="w-full bg-foreground text-background hover:bg-foreground/90 h-12"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing Audio...
          </>
        ) : (
          <>
            <Scan className="w-5 h-5 mr-2" />
            Verify Audio
          </>
        )}
      </Button>

      {result && <ResultCard result={result} />}
    </div>
  )
}
