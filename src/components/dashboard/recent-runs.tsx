"use client";

import { FlaskConical } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

interface RecentRunsProps {
  runs: ExperimentRun[];
  agents: Agent[];
  channels: ChannelConfig[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function RecentRuns({ runs, agents, channels }: RecentRunsProps) {
  const recentRuns = [...runs]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  if (recentRuns.length === 0) {
    return (
      <div
        className={cn(
          "border border-dashed border-neutral-300 rounded-2xl p-12",
          "flex flex-col items-center justify-center text-center gap-3"
        )}
      >
        <FlaskConical className="w-8 h-8 text-neutral-300" />
        <p className="text-sm text-neutral-500">אין ריצות עדיין</p>
      </div>
    );
  }

  const agentMap = new Map(agents.map((a) => [a.id, a.name]));
  const channelMap = new Map(channels.map((c) => [c.id, c.name]));

  return (
    <div className="border border-neutral-200 rounded-2xl bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-neutral-100">
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              סוכן
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              ערוץ
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              מודל
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              טוקנים
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              עלות
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              Latency
            </TableHead>
            <TableHead className="text-right text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              תאריך
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentRuns.map((run) => (
            <TableRow key={run.id} className="border-neutral-100">
              <TableCell className="text-sm text-neutral-950 font-medium">
                {agentMap.get(run.agentId) ?? "—"}
              </TableCell>
              <TableCell className="text-sm text-neutral-600">
                {channelMap.get(run.channelId) ?? "—"}
              </TableCell>
              <TableCell className="text-xs text-neutral-500 font-mono">
                {run.model}
              </TableCell>
              <TableCell className="text-sm text-neutral-600 tabular-nums">
                {(run.inputTokens + run.outputTokens).toLocaleString("he-IL")}
              </TableCell>
              <TableCell className="text-sm text-neutral-600 tabular-nums">
                ${run.costUsd.toFixed(4)}
              </TableCell>
              <TableCell className="text-sm text-neutral-600 tabular-nums">
                {run.latencyMs.toLocaleString("he-IL")} ms
              </TableCell>
              <TableCell className="text-sm text-neutral-500">
                {formatDate(run.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
