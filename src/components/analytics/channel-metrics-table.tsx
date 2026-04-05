"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ChannelUsageSnapshot } from "@/modules/analytics/models/channel-usage-snapshot";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { Agent } from "@/modules/agents/models/agent";

interface ChannelMetricsTableProps {
  snapshots: ChannelUsageSnapshot[];
  channels: ChannelConfig[];
  agents: Agent[];
}

export function ChannelMetricsTable({ snapshots, channels, agents }: ChannelMetricsTableProps) {
  function getChannelName(channelId: string) {
    return channels.find((c) => c.id === channelId)?.name || "—";
  }

  function getAgentName(agentId: string) {
    return agents.find((a) => a.id === agentId)?.name || "—";
  }

  function getChannelMeta(channelId: string) {
    const ch = channels.find((c) => c.id === channelId);
    return { provider: ch?.provider || "—", model: ch?.model || "—" };
  }

  return (
    <div className="border border-neutral-200 rounded-2xl overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-neutral-50">
            <TableHead className="text-xs font-bold text-right">ערוץ</TableHead>
            <TableHead className="text-xs font-bold text-right">סוכן</TableHead>
            <TableHead className="text-xs font-bold text-right">ספק</TableHead>
            <TableHead className="text-xs font-bold text-right">מודל</TableHead>
            <TableHead className="text-xs font-bold text-right">הודעות</TableHead>
            <TableHead className="text-xs font-bold text-right">Tokens</TableHead>
            <TableHead className="text-xs font-bold text-right">עלות</TableHead>
            <TableHead className="text-xs font-bold text-right">Latency</TableHead>
            <TableHead className="text-xs font-bold text-right">שגיאות</TableHead>
            <TableHead className="text-xs font-bold text-right">תמונות</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {snapshots.map((s) => {
            const meta = getChannelMeta(s.channelId);
            return (
              <TableRow key={s.id} className="hover:bg-neutral-50 transition-colors">
                <TableCell className="text-xs font-bold">{getChannelName(s.channelId)}</TableCell>
                <TableCell className="text-xs text-neutral-500">{getAgentName(s.agentId)}</TableCell>
                <TableCell className="text-xs text-neutral-500">{meta.provider}</TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-400">{meta.model}</TableCell>
                <TableCell className="font-mono text-[10px]">{s.totalMessages}</TableCell>
                <TableCell className="font-mono text-[10px]">
                  {(s.totalInputTokens + s.totalOutputTokens).toLocaleString()}
                </TableCell>
                <TableCell className="font-mono text-[10px]">${s.totalCostUsd.toFixed(4)}</TableCell>
                <TableCell className="font-mono text-[10px]">{s.averageLatencyMs}ms</TableCell>
                <TableCell className="font-mono text-[10px] text-red-400">{s.errorCount}</TableCell>
                <TableCell className="font-mono text-[10px]">{s.imageInputCount}</TableCell>
              </TableRow>
            );
          })}
          {snapshots.length === 0 && (
            <TableRow>
              <TableCell colSpan={10} className="text-center text-neutral-400 text-xs py-8">
                אין נתונים עדיין
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
