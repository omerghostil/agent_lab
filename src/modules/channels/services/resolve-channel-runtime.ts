import type { AgentVersion } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "../models/channel-config";

export interface ChannelRuntime {
  provider: "openai" | "gemini";
  model: string;
  temperature: number;
  maxOutputTokens: number;
  timeoutMs: number;
  apiKey: string;
}

/**
 * ממזג הגדרות ערוץ עם הגדרות גרסת סוכן לרזולוציית runtime.
 * הערוץ יכול לדרוס כל פרמטר של המודל.
 */
export function resolveChannelRuntime(
  version: AgentVersion,
  channel: ChannelConfig
): ChannelRuntime {
  return {
    provider: channel.provider,
    model: channel.model,
    temperature: channel.overrides.temperature ?? version.responseFormat.temperature,
    maxOutputTokens: channel.overrides.maxOutputTokens ?? version.responseFormat.maxOutputTokens,
    timeoutMs: channel.overrides.timeoutMs ?? version.modelConfig.timeoutMs,
    apiKey: channel.userApiKey,
  };
}
