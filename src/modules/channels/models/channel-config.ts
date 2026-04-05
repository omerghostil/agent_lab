export interface ChannelConfig {
  id: string;
  agentId: string;
  agentVersionId: string;

  name: string;
  purpose: string;
  isActive: boolean;

  provider: "openai" | "gemini";
  model: string;

  userApiKey: string;
  adminApiKey: string;

  overrides: ChannelOverrides;

  createdAt: string;
  updatedAt: string;
}

export interface ChannelOverrides {
  temperature?: number;
  maxOutputTokens?: number;
  responseTemplate?: "free" | "json" | "bullet_summary" | "alert_format";
  timeoutMs?: number;
  monthlyBudgetUsd?: number;
}
