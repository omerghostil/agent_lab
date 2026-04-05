export interface ChatSession {
  id: string;
  channelId: string;
  agentId: string;
  agentVersionId: string;

  title: string;
  status: "active" | "closed" | "error";

  messages: ChatMessage[];

  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: number;
  averageCostPerMessage: number;
  averageLatencyMs: number;
  messageCount: number;

  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: "user" | "assistant" | "system";
  content: string;
  imageAssetId?: string;

  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  latencyMs: number;
  model: string;
  provider: string;

  createdAt: string;
}
