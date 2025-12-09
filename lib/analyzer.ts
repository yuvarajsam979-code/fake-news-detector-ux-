import type {
  ContentType,
  AnalysisResult,
  Verdict,
  DNAComponent,
  TimelineEvent,
  EmotionAnalysis,
  ProofChain,
  VisualForensics,
  ImpactAssessment,
  CrowdIntelligence,
  CorrectedVersion,
} from "./types"

function generateRealityScore(verdict: Verdict, confidence: number): number {
  const base = verdict === "verified" ? 75 : verdict === "suspicious" ? 45 : 15
  const variance = Math.floor(Math.random() * 20) - 10
  return Math.min(100, Math.max(0, base + variance + Math.floor(confidence * 0.1)))
}

function generateDNAComponents(verdict: Verdict): DNAComponent[] {
  const isGood = verdict === "verified"
  const isBad = verdict === "fake"

  return [
    {
      name: "Source DNA",
      score: isGood
        ? 78 + Math.floor(Math.random() * 20)
        : isBad
          ? 15 + Math.floor(Math.random() * 25)
          : 45 + Math.floor(Math.random() * 20),
      details: isGood
        ? "Credible, established news source with fact-checking history"
        : isBad
          ? "Unknown or flagged source with history of misinformation"
          : "Source credibility could not be fully verified",
    },
    {
      name: "Language Tone",
      score: isGood
        ? 82 + Math.floor(Math.random() * 15)
        : isBad
          ? 22 + Math.floor(Math.random() * 20)
          : 50 + Math.floor(Math.random() * 15),
      details: isGood
        ? "Neutral, factual language with balanced reporting"
        : isBad
          ? "Sensationalized language with emotional manipulation"
          : "Some sensational phrases detected",
    },
    {
      name: "Claim Verification",
      score: isGood
        ? 90 + Math.floor(Math.random() * 10)
        : isBad
          ? 12 + Math.floor(Math.random() * 18)
          : 40 + Math.floor(Math.random() * 20),
      details: isGood
        ? "All claims verified against multiple trusted sources"
        : isBad
          ? "Multiple claims debunked by fact-checkers"
          : "Some claims lack verifiable sources",
    },
    {
      name: "Image Authenticity",
      score: isGood
        ? 85 + Math.floor(Math.random() * 15)
        : isBad
          ? 18 + Math.floor(Math.random() * 22)
          : 55 + Math.floor(Math.random() * 15),
      details: isGood
        ? "Images match context and are unmanipulated"
        : isBad
          ? "Images show signs of manipulation or are misattributed"
          : "Image origin could not be fully traced",
    },
    {
      name: "Citation Quality",
      score: isGood
        ? 88 + Math.floor(Math.random() * 12)
        : isBad
          ? 8 + Math.floor(Math.random() * 15)
          : 35 + Math.floor(Math.random() * 25),
      details: isGood
        ? "Proper citations from peer-reviewed and official sources"
        : isBad
          ? "No citations or citations to unreliable sources"
          : "Limited citations available",
    },
  ]
}

function generateTimeline(verdict: Verdict): TimelineEvent[] {
  const now = new Date()
  const events: TimelineEvent[] = []

  if (verdict === "fake") {
    events.push(
      {
        time: "2 days ago, 9:00 AM",
        event: "First posted on suspicious website",
        platform: "Unknown Blog",
        type: "origin",
      },
      { time: "2 days ago, 9:15 AM", event: "Shared on Telegram groups", platform: "Telegram", type: "spread" },
      { time: "2 days ago, 10:30 AM", event: "Went viral on WhatsApp", platform: "WhatsApp", type: "viral" },
      { time: "2 days ago, 2:00 PM", event: "Memes and screenshots created", platform: "Twitter/X", type: "spread" },
      {
        time: "1 day ago, 11:00 AM",
        event: "Fact-checkers flagged content",
        platform: "AFP Fact Check",
        type: "debunked",
      },
      {
        time: "Today, 8:00 AM",
        event: "Multiple organizations debunked",
        platform: "Snopes, PolitiFact",
        type: "debunked",
      },
    )
  } else if (verdict === "verified") {
    events.push(
      { time: "3 days ago, 10:00 AM", event: "Original report published", platform: "Reuters", type: "origin" },
      { time: "3 days ago, 2:00 PM", event: "Picked up by major outlets", platform: "AP, BBC", type: "spread" },
      {
        time: "2 days ago, 9:00 AM",
        event: "Official statement released",
        platform: "Government Portal",
        type: "verified",
      },
      {
        time: "1 day ago, 3:00 PM",
        event: "Independent verification completed",
        platform: "Multiple Sources",
        type: "verified",
      },
    )
  } else {
    events.push(
      { time: "5 days ago", event: "First appearance online", platform: "Social Media", type: "origin" },
      { time: "3 days ago", event: "Started gaining traction", platform: "Multiple Platforms", type: "spread" },
      { time: "1 day ago", event: "Under review by fact-checkers", platform: "Pending", type: "spread" },
    )
  }

  return events
}

function generateEmotionAnalysis(verdict: Verdict): EmotionAnalysis {
  if (verdict === "fake") {
    return {
      fear: 75 + Math.floor(Math.random() * 20),
      anger: 65 + Math.floor(Math.random() * 25),
      shock: 80 + Math.floor(Math.random() * 15),
      hope: 10 + Math.floor(Math.random() * 15),
      suspicion: 70 + Math.floor(Math.random() * 20),
      urgency: 85 + Math.floor(Math.random() * 15),
    }
  } else if (verdict === "verified") {
    return {
      fear: 10 + Math.floor(Math.random() * 15),
      anger: 15 + Math.floor(Math.random() * 10),
      shock: 20 + Math.floor(Math.random() * 15),
      hope: 45 + Math.floor(Math.random() * 20),
      suspicion: 5 + Math.floor(Math.random() * 10),
      urgency: 25 + Math.floor(Math.random() * 15),
    }
  } else {
    return {
      fear: 40 + Math.floor(Math.random() * 20),
      anger: 35 + Math.floor(Math.random() * 20),
      shock: 45 + Math.floor(Math.random() * 20),
      hope: 30 + Math.floor(Math.random() * 15),
      suspicion: 50 + Math.floor(Math.random() * 20),
      urgency: 55 + Math.floor(Math.random() * 20),
    }
  }
}

function generateProofChain(verdict: Verdict): ProofChain {
  if (verdict === "verified") {
    return {
      supporting: [
        { type: "Official Statement", description: "Government press release confirms details", credibility: 95 },
        { type: "News Article", description: "Reuters original reporting with sources", credibility: 92 },
        { type: "Scientific Study", description: "Peer-reviewed research supports claims", credibility: 98 },
        { type: "Video Evidence", description: "Unedited footage from verified source", credibility: 88 },
      ],
      contradicting: [],
    }
  } else if (verdict === "fake") {
    return {
      supporting: [{ type: "Unverified Blog", description: "Single anonymous blog post", credibility: 12 }],
      contradicting: [
        {
          type: "Fact-Check Article",
          description: "AFP Fact Check debunked this claim",
          url: "https://factcheck.afp.com",
          credibility: 95,
        },
        {
          type: "Fact-Check Article",
          description: "Snopes rated this as False",
          url: "https://snopes.com",
          credibility: 93,
        },
        { type: "Official Denial", description: "Organization mentioned denies claims", credibility: 90 },
        { type: "Reverse Image Search", description: "Image from unrelated 2019 event", credibility: 88 },
        { type: "Expert Analysis", description: "Subject matter experts refute claims", credibility: 91 },
      ],
    }
  } else {
    return {
      supporting: [{ type: "News Article", description: "One mainstream outlet reported similar", credibility: 65 }],
      contradicting: [
        { type: "Missing Source", description: "Original source cannot be verified", credibility: 70 },
        { type: "Outdated Info", description: "Statistics appear to be from old data", credibility: 60 },
      ],
    }
  }
}

function generateVisualForensics(verdict: Verdict): VisualForensics {
  if (verdict === "fake") {
    return {
      lightingMismatch: { detected: true, regions: ["Face area", "Background left"], confidence: 87 },
      edgeInconsistencies: { detected: true, regions: ["Around subject", "Hair edges"], confidence: 79 },
      pixelNoise: { detected: true, regions: ["Facial region", "Hands"], confidence: 82 },
      shadowMismatch: { detected: true, regions: ["Ground shadow", "Object shadows"], confidence: 74 },
      metadataStripped: true,
      compressionArtifacts: true,
    }
  } else if (verdict === "verified") {
    return {
      lightingMismatch: { detected: false, regions: [], confidence: 0 },
      edgeInconsistencies: { detected: false, regions: [], confidence: 0 },
      pixelNoise: { detected: false, regions: [], confidence: 0 },
      shadowMismatch: { detected: false, regions: [], confidence: 0 },
      metadataStripped: false,
      compressionArtifacts: false,
    }
  } else {
    return {
      lightingMismatch: { detected: false, regions: [], confidence: 0 },
      edgeInconsistencies: { detected: true, regions: ["Minor edge areas"], confidence: 45 },
      pixelNoise: { detected: false, regions: [], confidence: 0 },
      shadowMismatch: { detected: false, regions: [], confidence: 0 },
      metadataStripped: true,
      compressionArtifacts: true,
    }
  }
}

function generateImpactAssessment(verdict: Verdict): ImpactAssessment {
  if (verdict === "fake") {
    return {
      panic: 70 + Math.floor(Math.random() * 25),
      economicLoss: 45 + Math.floor(Math.random() * 30),
      publicConfusion: 80 + Math.floor(Math.random() * 20),
      politicalManipulation: 60 + Math.floor(Math.random() * 30),
      healthRisk: 35 + Math.floor(Math.random() * 40),
      socialDivision: 65 + Math.floor(Math.random() * 25),
    }
  } else {
    return {
      panic: 0,
      economicLoss: 0,
      publicConfusion: 0,
      politicalManipulation: 0,
      healthRisk: 0,
      socialDivision: 0,
    }
  }
}

function generateCrowdIntelligence(verdict: Verdict): CrowdIntelligence {
  const totalVotes = 500 + Math.floor(Math.random() * 2000)

  if (verdict === "fake") {
    const fakeVotes = Math.floor(totalVotes * (0.7 + Math.random() * 0.2))
    const realVotes = Math.floor(totalVotes * (0.05 + Math.random() * 0.1))
    return { realVotes, fakeVotes, unsureVotes: totalVotes - fakeVotes - realVotes, totalVotes }
  } else if (verdict === "verified") {
    const realVotes = Math.floor(totalVotes * (0.75 + Math.random() * 0.2))
    const fakeVotes = Math.floor(totalVotes * (0.02 + Math.random() * 0.05))
    return { realVotes, fakeVotes, unsureVotes: totalVotes - fakeVotes - realVotes, totalVotes }
  } else {
    const unsureVotes = Math.floor(totalVotes * (0.4 + Math.random() * 0.2))
    const realVotes = Math.floor(totalVotes * (0.2 + Math.random() * 0.15))
    return { realVotes, fakeVotes: totalVotes - realVotes - unsureVotes, unsureVotes, totalVotes }
  }
}

function generateCorrectedVersion(verdict: Verdict): CorrectedVersion | undefined {
  if (verdict !== "fake") return undefined

  return {
    original: "BREAKING: Scientists confirm shocking discovery that changes everything we know!",
    corrected:
      "Researchers publish preliminary findings that may contribute to ongoing scientific discussion in this field.",
    changes: [
      "Removed sensationalized 'BREAKING' prefix",
      "Changed 'shocking discovery' to 'preliminary findings'",
      "Removed hyperbolic 'changes everything we know'",
      "Added appropriate hedging language",
      "Referenced proper scientific process",
    ],
  }
}

export async function analyzeContent(content: string, contentType: ContentType): Promise<AnalysisResult> {
  const processingTime = 1.5 + Math.random() * 2
  await new Promise((resolve) => setTimeout(resolve, processingTime * 1000))

  const scenarios = getAnalysisScenarios(contentType)
  const selectedScenario = scenarios[Math.floor(Math.random() * scenarios.length)]

  const verdict = selectedScenario.verdict
  const confidence = selectedScenario.confidence

  return {
    ...selectedScenario,
    processingTime: Math.round(processingTime * 10) / 10,
    contentType,
    realityScore: generateRealityScore(verdict, confidence),
    dnaComponents: generateDNAComponents(verdict),
    timeline: generateTimeline(verdict),
    emotions: generateEmotionAnalysis(verdict),
    proofChain: generateProofChain(verdict),
    visualForensics: contentType === "image" ? generateVisualForensics(verdict) : undefined,
    impactAssessment: generateImpactAssessment(verdict),
    crowdIntelligence: generateCrowdIntelligence(verdict),
    correctedVersion: generateCorrectedVersion(verdict),
  }
}

function getAnalysisScenarios(
  contentType: ContentType,
): Omit<
  AnalysisResult,
  | "processingTime"
  | "contentType"
  | "realityScore"
  | "dnaComponents"
  | "timeline"
  | "emotions"
  | "proofChain"
  | "visualForensics"
  | "impactAssessment"
  | "crowdIntelligence"
  | "correctedVersion"
>[] {
  const textScenarios = [
    {
      verdict: "fake" as Verdict,
      confidence: 89,
      summary:
        "This content contains multiple factual inaccuracies and shows patterns consistent with AI-generated misinformation. The claims made have been debunked by multiple fact-checking organizations.",
      reasons: [
        "Contains verifiable false claims about scientific data that contradict peer-reviewed research",
        "Writing patterns show signs of AI generation including repetitive sentence structures and unusual phrasing",
        "The quoted statistics cannot be traced to any legitimate source",
        "Similar content has been flagged as misinformation on multiple platforms",
        "The alleged source organization does not exist or has denied these claims",
      ],
      detectionFlags: ["AI-Generated Text", "False Statistics", "Debunked Claims"],
      sources: [
        { name: "AFP Fact Check", url: "https://factcheck.afp.com", type: "contradicting" as const },
        { name: "PolitiFact", url: "https://politifact.com", type: "contradicting" as const },
        { name: "Snopes", url: "https://snopes.com", type: "contradicting" as const },
      ],
      aiGenerated: true,
    },
    {
      verdict: "verified" as Verdict,
      confidence: 94,
      summary:
        "This content has been verified as authentic. The claims made are supported by credible sources and the information aligns with established facts from reputable organizations.",
      reasons: [
        "All factual claims have been cross-referenced with official government databases",
        "The writing style is consistent with human journalism standards",
        "Multiple independent news organizations have reported similar information",
        "Quoted sources have been contacted and confirmed the statements",
        "No indicators of AI generation or manipulation detected",
      ],
      detectionFlags: [],
      sources: [
        { name: "Reuters", url: "https://reuters.com", type: "supporting" as const },
        { name: "Associated Press", url: "https://ap.com", type: "supporting" as const },
      ],
      aiGenerated: false,
    },
    {
      verdict: "suspicious" as Verdict,
      confidence: 67,
      summary:
        "This content shows some concerning patterns but cannot be definitively classified as fake. Some claims are unverifiable, and the source credibility is questionable.",
      reasons: [
        "The original source of this information could not be independently verified",
        "Some statistics appear to be outdated or taken out of context",
        "The publication has a history of publishing sensationalized content",
        "Key claims lack supporting evidence or citations",
        "The emotional tone and urgency suggests potential manipulation",
      ],
      detectionFlags: ["Unverified Source", "Missing Citations", "Sensationalized"],
      sources: [{ name: "Media Bias/Fact Check", url: "https://mediabiasfactcheck.com" }],
      aiGenerated: false,
    },
  ]

  const imageScenarios = [
    {
      verdict: "fake" as Verdict,
      confidence: 92,
      summary:
        "This image shows clear signs of digital manipulation. AI analysis detected inconsistencies in lighting, facial features, and pixel patterns typical of deepfake or AI-generated content.",
      reasons: [
        "Facial analysis detected unnatural eye reflections inconsistent with the lighting environment",
        "Background elements show warping artifacts around the subject indicating manipulation",
        "Metadata analysis reveals the image was processed with known deepfake software",
        "Hair and skin texture patterns are consistent with AI image generation models",
        "Shadow directions are physically inconsistent across the image",
      ],
      detectionFlags: ["Deepfake Detected", "AI-Generated", "Manipulated"],
      sources: [
        { name: "Google Reverse Image Search", url: "https://images.google.com" },
        { name: "TinEye", url: "https://tineye.com" },
      ],
      aiGenerated: true,
      manipulationDetails: [
        { type: "Face Swap", confidence: 87, regions: ["Face area"] },
        { type: "Background Edit", confidence: 73, regions: ["Left background"] },
      ],
    },
    {
      verdict: "verified" as Verdict,
      confidence: 96,
      summary:
        "This image appears to be authentic. No signs of manipulation, AI generation, or editing were detected. The image metadata is consistent with the claimed source.",
      reasons: [
        "No facial manipulation artifacts detected in the image",
        "Lighting and shadows are physically consistent throughout",
        "Image compression patterns are consistent with original camera capture",
        "EXIF metadata matches the claimed device and timestamp",
        "Reverse image search confirms this is the original unaltered image",
      ],
      detectionFlags: [],
      sources: [{ name: "Original Source Verified", url: "#" }],
      aiGenerated: false,
    },
    {
      verdict: "suspicious" as Verdict,
      confidence: 58,
      summary:
        "This image shows some anomalies that warrant caution. While not definitively fake, certain elements raise questions about its authenticity.",
      reasons: [
        "Minor inconsistencies detected in edge areas that could indicate editing",
        "Image has been heavily compressed, making detailed analysis difficult",
        "Some metadata fields appear to have been stripped or modified",
        "The image has been circulated previously with different captions",
        "Cannot confirm the original source or context of the image",
      ],
      detectionFlags: ["Metadata Stripped", "Recontextualized", "Compression Artifacts"],
      sources: [],
      aiGenerated: false,
    },
  ]

  const videoScenarios = [
    {
      verdict: "fake" as Verdict,
      confidence: 88,
      summary:
        "This video contains deepfake elements. AI analysis detected face-swapping technology and audio manipulation. The lip movements do not match the audio track naturally.",
      reasons: [
        "Facial mapping inconsistencies detected during rapid head movements",
        "Audio waveform analysis shows signs of voice cloning or synthesis",
        "Lip-sync accuracy drops below natural thresholds in multiple segments",
        "Temporal artifacts visible during face transitions between frames",
        "Background noise patterns are inconsistent with claimed recording environment",
      ],
      detectionFlags: ["Deepfake Video", "Voice Clone", "Lip-Sync Mismatch"],
      sources: [{ name: "Deepware Scanner", url: "https://deepware.ai" }],
      aiGenerated: true,
      manipulationDetails: [
        { type: "Face Swap", confidence: 88, regions: ["0:00-1:30"] },
        { type: "Voice Clone", confidence: 79, regions: ["Full audio"] },
      ],
    },
    {
      verdict: "verified" as Verdict,
      confidence: 91,
      summary:
        "This video appears authentic with no signs of deepfake technology or manipulation. The audio and visual elements are naturally synchronized.",
      reasons: [
        "Facial movements and micro-expressions appear natural throughout",
        "Audio-visual synchronization is within natural parameters",
        "No frame interpolation or generation artifacts detected",
        "Video codec analysis shows no signs of splicing or editing",
        "The original source and context have been verified",
      ],
      detectionFlags: [],
      sources: [{ name: "Original Broadcaster", url: "#" }],
      aiGenerated: false,
    },
  ]

  const audioScenarios = [
    {
      verdict: "fake" as Verdict,
      confidence: 85,
      summary:
        "This audio recording shows strong indicators of AI voice synthesis or cloning. Spectral analysis reveals patterns inconsistent with natural human speech.",
      reasons: [
        "Voice spectrogram shows unnaturally consistent formant frequencies",
        "Breathing patterns are absent or artificially inserted at unnatural intervals",
        "Pitch variations lack the micro-fluctuations present in natural speech",
        "Background room tone is suspiciously consistent throughout the recording",
        "Voice comparison with known samples shows significant deviation in unique voice markers",
      ],
      detectionFlags: ["AI Voice Clone", "Synthetic Speech", "Manipulated Audio"],
      sources: [{ name: "Voice Analysis Lab", url: "#" }],
      aiGenerated: true,
      manipulationDetails: [
        { type: "Voice Synthesis", confidence: 85, regions: ["Full recording"] },
        { type: "Audio Splicing", confidence: 62, regions: ["0:45-1:12"] },
      ],
    },
    {
      verdict: "verified" as Verdict,
      confidence: 93,
      summary:
        "This audio recording appears to be authentic human speech with no signs of AI generation or manipulation. Voice characteristics match natural patterns.",
      reasons: [
        "Natural breathing patterns and pauses detected throughout",
        "Voice characteristics show expected human variability",
        "Background audio is consistent with claimed recording environment",
        "No splicing or editing artifacts detected in waveform analysis",
        "Speaker identity verified through voice biometric comparison",
      ],
      detectionFlags: [],
      sources: [],
      aiGenerated: false,
    },
  ]

  switch (contentType) {
    case "text":
      return textScenarios
    case "image":
      return imageScenarios
    case "video":
      return videoScenarios
    case "audio":
      return audioScenarios
    default:
      return textScenarios
  }
}
