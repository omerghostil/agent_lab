"use client";

import type { ChatSession } from "@/modules/chats/models/chat-session";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface ChatUsageCardProps {
  session: ChatSession;
  channel?: ChannelConfig;
}

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

function formatCost(usd: number): string {
  return `$${usd.toFixed(4)}`;
}

function formatLatency(ms: number): string {
  if (ms >= 1_000) return `${(ms / 1_000).toFixed(1)}s`;
  return `${Math.round(ms)}ms`;
}

export function ChatUsageCard({ session, channel }: ChatUsageCardProps) {
  const stats = [
    { label: "הודעות", value: session.messageCount.toString() },
    { label: "input", value: formatTokens(session.totalInputTokens) },
    { label: "output", value: formatTokens(session.totalOutputTokens) },
    { label: "עלות", value: formatCost(session.totalCostUsd) },
    { label: "עלות/הודעה", value: formatCost(session.averageCostPerMessage) },
    { label: "latency ממוצע", value: formatLatency(session.averageLatencyMs) },
  ];

  return (
    <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50/50">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
        {stats.map((s) => (
          <div key={s.label}>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold block mb-1">
              {s.label}
            </span>
            <span className="font-mono text-[10px] text-neutral-950 font-medium">
              {s.value}
            </span>
          </div>
        ))}
      </div>

      {channel && (
        <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold block mb-1">
              ספק
            </span>
            <span className="font-mono text-[10px] text-neutral-950">
              {channel.provider}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold block mb-1">
              מודל
            </span>
            <span className="font-mono text-[10px] text-neutral-950">
              {channel.model}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
