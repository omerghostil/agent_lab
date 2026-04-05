"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { AgentOverview } from "@/components/dashboard/agent-overview";
import { RecentRuns } from "@/components/dashboard/recent-runs";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

export default function DashboardPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);
  const [runs, setRuns] = useState<ExperimentRun[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS));
    setChannels(getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS));
    setRuns(getItems<ExperimentRun>(STORAGE_KEYS.EXPERIMENT_RUNS));
    setIsLoaded(true);
  }, []);

  const totalRuns = runs.length;
  const totalTokens = runs.reduce(
    (sum, r) => sum + r.inputTokens + r.outputTokens,
    0
  );
  const totalCostUsd = runs.reduce((sum, r) => sum + r.costUsd, 0);
  const averageLatencyMs =
    totalRuns > 0
      ? runs.reduce((sum, r) => sum + r.latencyMs, 0) / totalRuns
      : 0;

  const activeChannels = channels.filter((c) => c.isActive);

  if (!isLoaded) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-48 bg-neutral-100 rounded" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 bg-neutral-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
            סקירה כללית
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 mt-2">
            דשבורד
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <Button
            asChild
            className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold"
          >
            <Link href="/agents/new">
              <Plus className="w-4 h-4" />
              צור סוכן חדש
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full h-12 px-7 text-sm font-bold"
          >
            <Link href="/playground">
              <Play className="w-4 h-4" />
              פתח Playground
            </Link>
          </Button>
        </div>
      </div>

      <KpiCards
        data={{ totalRuns, totalTokens, totalCostUsd, averageLatencyMs }}
      />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-neutral-950">סוכנים פעילים</h3>
          {activeChannels.length > 0 && (
            <span className="text-xs text-neutral-400">
              {activeChannels.length} ערוצים פעילים
            </span>
          )}
        </div>
        <AgentOverview agents={agents} channels={channels} runs={runs} />
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold text-neutral-950">ריצות אחרונות</h3>
        <RecentRuns runs={runs} agents={agents} channels={channels} />
      </section>
    </div>
  );
}
