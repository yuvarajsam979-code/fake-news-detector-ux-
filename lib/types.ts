export type ContentType = "text" | "image" | "video" | "audio"

export type Verdict = "verified" | "fake" | "suspicious" | "unknown"

export interface Source {
  name: string
  url: string
  type?: "supporting" | "contradicting"
}

export interface DNAComponent {
  name: string
  score: number
  details: string
}

export interface TimelineEvent {
  time: string
  event: string
  platform: string
  type: "origin" | "spread" | "viral" | "debunked" | "verified"
}

export interface EmotionAnalysis {
  fear: number
  anger: number
  shock: number
  hope: number
  suspicion: number
  urgency: number
}

export interface ProofChain {
  supporting: ProofItem[]
  contradicting: ProofItem[]
}

export interface ProofItem {
  type: string
  description: string
  url?: string
  credibility: number
}

export interface VisualForensics {
  lightingMismatch: { detected: boolean; regions: string[]; confidence: number }
  edgeInconsistencies: { detected: boolean; regions: string[]; confidence: number }
  pixelNoise: { detected: boolean; regions: string[]; confidence: number }
  shadowMismatch: { detected: boolean; regions: string[]; confidence: number }
  metadataStripped: boolean
  compressionArtifacts: boolean
}

export interface ImpactAssessment {
  panic: number
  economicLoss: number
  publicConfusion: number
  politicalManipulation: number
  healthRisk: number
  socialDivision: number
}

export interface CrowdIntelligence {
  realVotes: number
  fakeVotes: number
  unsureVotes: number
  totalVotes: number
}

export interface CorrectedVersion {
  original: string
  corrected: string
  changes: string[]
}

export interface AnalysisResult {
  verdict: Verdict
  confidence: number
  summary: string
  reasons: string[]
  detectionFlags?: string[]
  sources?: Source[]
  processingTime: number
  contentType: ContentType
  aiGenerated?: boolean
  manipulationDetails?: {
    type: string
    confidence: number
    regions?: string[]
  }[]
  realityScore: number
  dnaComponents: DNAComponent[]
  timeline: TimelineEvent[]
  emotions: EmotionAnalysis
  proofChain: ProofChain
  visualForensics?: VisualForensics
  impactAssessment: ImpactAssessment
  crowdIntelligence: CrowdIntelligence
  correctedVersion?: CorrectedVersion
}
