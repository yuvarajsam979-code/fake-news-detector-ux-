"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResultCard } from "@/components/result-card"
import { Scan, Link2, FileText, Loader2 } from "lucide-react"
import { analyzeContent } from "@/lib/analyzer"
import type { AnalysisResult } from "@/lib/types"

export function TextDetection() {
  const [inputType, setInputType] = useState<"text" | "url">("text")
  const [text, setText] = useState("")
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const handleAnalyze = async () => {
    const content = inputType === "text" ? text : url
    if (!content.trim()) return

    setIsAnalyzing(true)
    setResult(null)

    try {
      const analysisResult = await analyzeContent(content, "text")
      setResult(analysisResult)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">Text & News Verification</h3>
        <p className="text-muted-foreground text-sm">
          Paste text, news articles, or social media posts to check for misinformation, fake claims, or AI-generated
          content.
        </p>
      </div>

      <Tabs value={inputType} onValueChange={(v) => setInputType(v as "text" | "url")}>
        <TabsList className="grid grid-cols-2 w-full max-w-xs bg-secondary">
          <TabsTrigger value="text" className="gap-2">
            <FileText className="w-4 h-4" />
            Paste Text
          </TabsTrigger>
          <TabsTrigger value="url" className="gap-2">
            <Link2 className="w-4 h-4" />
            Enter URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="text-input">Content to Verify</Label>
            <Textarea
              id="text-input"
              placeholder="Paste the text, news article, or social media post you want to verify..."
              className="min-h-[200px] bg-input border-border resize-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">{text.length} characters</p>
          </div>
        </TabsContent>

        <TabsContent value="url" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="url-input">Article URL</Label>
            <Input
              id="url-input"
              type="url"
              placeholder="https://example.com/news-article"
              className="bg-input border-border"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">We&apos;ll fetch and analyze the content from this URL</p>
          </div>
        </TabsContent>
      </Tabs>

      <Button
        onClick={handleAnalyze}
        disabled={isAnalyzing || (inputType === "text" ? !text.trim() : !url.trim())}
        className="w-full bg-foreground text-background hover:bg-foreground/90 h-12"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Scan className="w-5 h-5 mr-2" />
            Verify Content
          </>
        )}
      </Button>

      {result && <ResultCard result={result} />}
    </div>
  )
}
