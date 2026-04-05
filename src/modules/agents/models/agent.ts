export interface Agent {
  id: string;
  name: string;
  description: string;
  avatarUrl?: string;
  currentVersionId: string;
  createdAt: string;
  updatedAt: string;
  isArchived: boolean;
}

export interface AgentVersion {
  id: string;
  agentId: string;
  versionNumber: number;
  isDraft: boolean;

  identity: AgentIdentity;
  knowledge: AgentKnowledge;
  imagePolicy: AgentImagePolicy;
  responseFormat: AgentResponseFormat;
  memoryPolicy: AgentMemoryPolicy;
  modelConfig: AgentModelConfig;
  advisorConfig: AgentAdvisorConfig;
  securityPolicy: AgentSecurityPolicy;
  scoringRubric: AgentScoringRubric;

  createdAt: string;
}

export interface AgentIdentity {
  role: string;
  tone: string;
  proactiveTopics: string[];
  forbiddenTopics: string[];
}

export interface AgentKnowledge {
  backgroundContext: string;
  allowedDisclosures: string;
}

export interface AgentImagePolicy {
  analysisMethod: string;
  compressionPolicy: "auto" | "manual" | "none";
  supportedInputs: ("camera" | "upload" | "text_only")[];
  savePolicy: "full" | "metadata_only" | "none";
}

export interface AgentResponseFormat {
  template: "free" | "json" | "bullet_summary" | "alert_format";
  maxOutputTokens: number;
  temperature: number;
  minConfidence: number;
  followUpPolicy: "always_ask" | "ask_when_uncertain" | "never_ask";
}

export interface AgentMemoryPolicy {
  autoSave: boolean;
  summarizeThreshold: number;
  memoryOnlyMode: boolean;
}

export interface AgentModelConfig {
  provider: "openai" | "gemini";
  model: string;
  fallbackProvider?: "openai" | "gemini";
  fallbackModel?: string;
  timeoutMs: number;
  runBudgetUsd: number;
  monthlyBudgetUsd: number;
}

export interface AgentAdvisorConfig {
  enabled: boolean;
  advisorPrompt: string;
}

export interface AgentSecurityPolicy {
  confidentialityLevel: "open" | "restricted" | "classified";
  redactLogs: boolean;
  maxInfoBoundary: string;
}

export interface AgentScoringRubric {
  accuracy: number;
  usefulness: number;
  operationalSensitivity: number;
  conciseness: number;
}
