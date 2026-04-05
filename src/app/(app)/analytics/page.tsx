"use client";

import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import { computeChannelMetrics } from "@/modules/analytics/services/compute-channel-metrics";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ChannelUsageSnapshot } from "@/modules/analytics/models/channel-usage-snapshot";
import { ChannelMetricsTable } from "@/components/analytics/channel-metrics-table";
import { ChannelCostSummary } from "@/components/analytics/channel-cost-summary";

export default function AnalyticsPage() {
  const [snapshots, setSnapshots] = useState<ChannelUsageSnapshot[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);

  useEffect(() => {
    const a = getItems<Agent>(STORAGE_KEYS.AGENTS);
    const c = getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS);
    setAgents(a);
    setChannels(c);

    const computed = c.map((ch) => computeChannelMetrics(ch.id, ch.agentId));
    setSnapshots(computed);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
      <div className="mb-8">
        <div className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-3">
          אנליטיקס
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">אנליטיקס ערוצים</h1>
        <p className="text-neutral-500 text-sm leading-relaxed mt-2">
          מדדי צריכה, עלות ותפעול לכל ערוץ
        </p>
      </div>

      {channels.length === 0 ? (
        <div className="border border-neutral-200 rounded-2xl p-12 text-center">
          <BarChart3 className="w-8 h-8 text-neutral-300 mx-auto mb-4" />
          <p className="text-neutral-500 text-sm">אין ערוצים עדיין. צור סוכן והוסף לו ערוצים.</p>
        </div>
      ) : (
        <div className="space-y-8">
          <ChannelCostSummary snapshots={snapshots} />
          <ChannelMetricsTable
            snapshots={snapshots}
            channels={channels}
            agents={agents}
          />
        </div>
      )}
    </div>
  );
}
