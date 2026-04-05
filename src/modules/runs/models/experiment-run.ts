export interface ExperimentRun {
  id: string;
  agentId: string;
  agentVersionId: string;
  channelId: string;
  sessionId: string;

  inputType: "camera" | "upload" | "text_only";
  inputAssetId?: string;
  inputText?: string;

  response: string;
  error?: string;

  model: string;
  provider: string;
  temperature: number;
  maxOutputTokens: number;

  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  latencyMs: number;

  memorySaved: boolean;
  memoryEntryId?: string;

  createdAt: string;
}
