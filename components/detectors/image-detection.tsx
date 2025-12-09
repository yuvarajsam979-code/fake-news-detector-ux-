"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResultCard } from "@/components/result-card"
import { Scan, Link2, Upload, ImageIcon, Loader2, X } from "lucide-react"
import { analyzeContent } from "@/lib/analyzer"
import type { AnalysisResult } from "@/lib/types"
import Image from "next/image"

export function ImageDetection() {
  const [inputType, setInputType] = useState<"upload" | "url">("upload")
  const [imageUrl, setImageUrl] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const handleAnalyze = async () => {
    const content = inputType === "upload" ? uploadedImage : imageUrl
    if (!content) return

    setIsAnalyzing(true)
    setResult(null)

    try {
      const analysisResult = await analyzeContent(content, "image")
      setResult(analysisResult)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearImage = () => {
    setUploadedImage(null)
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">Image Verification</h3>
        <p className="text-muted-foreground text-sm">
          Upload or paste an image URL to detect morphed photos, AI-generated images, manipulated screenshots, or
          deepfakes.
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
            Image URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-4">
          {uploadedImage ? (
            <div className="relative rounded-xl overflow-hidden border border-border bg-input">
              <Image
                src={uploadedImage || "/placeholder.svg"}
                alt="Uploaded image"
                width={800}
                height={400}
                className="w-full h-64 object-contain"
              />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={clearImage}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-foreground bg-secondary" : "border-border hover:border-muted-foreground"
              }`}
            >
              <input {...getInputProps()} />
              <ImageIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-2">
                {isDragActive ? "Drop the image here" : "Drag & drop an image, or click to select"}
              </p>
              <p className="text-xs text-muted-foreground">Supports PNG, JPG, GIF, WebP (max 10MB)</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="url" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="image-url">Image URL</Label>
            <Input
              id="image-url"
              type="url"
              placeholder="https://example.com/image.jpg"
              className="bg-input border-border"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
        </TabsContent>
      </Tabs>

      <Button
        onClick={handleAnalyze}
        disabled={isAnalyzing || (inputType === "upload" ? !uploadedImage : !imageUrl.trim())}
        className="w-full bg-foreground text-background hover:bg-foreground/90 h-12"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing Image...
          </>
        ) : (
          <>
            <Scan className="w-5 h-5 mr-2" />
            Verify Image
          </>
        )}
      </Button>

      {result && <ResultCard result={result} />}
    </div>
  )
}
