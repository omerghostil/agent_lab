"use client";

import { Activity, Coins, Cpu, Timer } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiData {
  totalRuns: number;
  totalTokens: number;
  totalCostUsd: number;
  averageLatencyMs: number;
}

const KPI_DEFINITIONS = [
  {
    key: "totalRuns" as const,
    label: "סה״כ ריצות",
    icon: Activity,
    format: (v: number) => v.toLocaleString("he-IL"),
  },
  {
    key: "totalTokens" as const,
    label: "סה״כ טוקנים",
    icon: Cpu,
    format: (v: number) => v.toLocaleString("he-IL"),
  },
  {
    key: "totalCostUsd" as const,
    label: "עלות מצטברת",
    icon: Coins,
    format: (v: number) => `$${v.toFixed(4)}`,
  },
  {
    key: "averageLatencyMs" as const,
    label: "Latency ממוצע",
    icon: Timer,
    format: (v: number) => `${Math.round(v)} ms`,
  },
];

interface KpiCardsProps {
  data: KpiData;
}

export function KpiCards({ data }: KpiCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {KPI_DEFINITIONS.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.key}
            className={cn(
              "border border-neutral-200 rounded-2xl p-6 bg-white",
              "hover:border-neutral-300 transition-colors"
            )}
          >
            <div className="flex items-center gap-2 mb-4">
              <Icon className="w-4 h-4 text-neutral-400" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                {kpi.label}
              </span>
            </div>
            <p className="text-2xl lg:text-3xl font-bold tracking-tight text-neutral-950">
              {kpi.format(data[kpi.key])}
            </p>
          </div>
        );
      })}
    </div>
  );
}
