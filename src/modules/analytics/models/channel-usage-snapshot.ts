export interface ChannelUsageSnapshot {
  id: string;
  channelId: string;
  agentId: string;

  totalMessages: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: number;
  averageCostPerMessage: number;
  averageLatencyMs: number;

  errorCount: number;
  retryCount: number;
  timeoutCount: number;

  imageInputCount: number;

  snapshotAt: string;
}
