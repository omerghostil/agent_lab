import type { ChannelUsageSnapshot } from "../models/channel-usage-snapshot";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";
import { getItems, STORAGE_KEYS, upsertItem } from "@/lib/storage";
import { v4 as uuid } from "uuid";

/**
 * מחשב סנאפשוט usage מצטבר לערוץ על סמך כל הריצות שלו.
 */
export function computeChannelMetrics(channelId: string, agentId: string): ChannelUsageSnapshot {
  const runs = getItems<ExperimentRun>(STORAGE_KEYS.EXPERIMENT_RUNS).filter(
    (r) => r.channelId === channelId
  );

  const totalMessages = runs.length;
  const totalInputTokens = runs.reduce((sum, r) => sum + r.inputTokens, 0);
  const totalOutputTokens = runs.reduce((sum, r) => sum + r.outputTokens, 0);
  const totalCostUsd = runs.reduce((sum, r) => sum + r.costUsd, 0);
  const errorCount = runs.filter((r) => r.error).length;
  const imageInputCount = runs.filter((r) => r.inputType !== "text_only").length;
  const latencies = runs.map((r) => r.latencyMs).filter((l) => l > 0);
  const averageLatencyMs = latencies.length > 0
    ? Math.round(latencies.reduce((s, l) => s + l, 0) / latencies.length)
    : 0;

  const snapshot: ChannelUsageSnapshot = {
    id: uuid(),
    channelId,
    agentId,
    totalMessages,
    totalInputTokens,
    totalOutputTokens,
    totalCostUsd: Math.round(totalCostUsd * 1_000_000) / 1_000_000,
    averageCostPerMessage: totalMessages > 0
      ? Math.round((totalCostUsd / totalMessages) * 1_000_000) / 1_000_000
      : 0,
    averageLatencyMs,
    errorCount,
    retryCount: 0,
    timeoutCount: 0,
    imageInputCount,
    snapshotAt: new Date().toISOString(),
  };

  upsertItem(STORAGE_KEYS.USAGE_SNAPSHOTS, snapshot);
  return snapshot;
}
