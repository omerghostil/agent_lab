"use client";

import { DollarSign, MessageSquare, Clock, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { ChannelUsageSnapshot } from "@/modules/analytics/models/channel-usage-snapshot";

interface ChannelCostSummaryProps {
  snapshots: ChannelUsageSnapshot[];
}

export function ChannelCostSummary({ snapshots }: ChannelCostSummaryProps) {
  const totalCost = snapshots.reduce((s, snap) => s + snap.totalCostUsd, 0);
  const totalMessages = snapshots.reduce((s, snap) => s + snap.totalMessages, 0);
  const avgCostPerMessage = totalMessages > 0 ? totalCost / totalMessages : 0;
  const avgLatency = snapshots.length > 0
    ? Math.round(snapshots.reduce((s, snap) => s + snap.averageLatencyMs, 0) / snapshots.length)
    : 0;

  const cards = [
    {
      label: "עלות כוללת",
      value: `$${totalCost.toFixed(4)}`,
      icon: DollarSign,
    },
    {
      label: "סך הודעות",
      value: totalMessages.toLocaleString(),
      icon: MessageSquare,
    },
    {
      label: "עלות ממוצעת להודעה",
      value: `$${avgCostPerMessage.toFixed(6)}`,
      icon: TrendingUp,
    },
    {
      label: "Latency ממוצע",
      value: `${avgLatency}ms`,
      icon: Clock,
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.label} className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6">
            <card.icon className="w-5 h-5 text-neutral-400 mb-3" strokeWidth={1.5} />
            <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-1">
              {card.label}
            </p>
            <p className="text-lg font-bold font-mono">{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
