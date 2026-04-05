"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RunDetailsDrawer } from "./run-details-drawer";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface RunTableProps {
  runs: ExperimentRun[];
  agents: Agent[];
  channels: ChannelConfig[];
}

const INPUT_TYPE_LABELS: Record<ExperimentRun["inputType"], string> = {
  camera: "מצלמה",
  upload: "העלאה",
  text_only: "טקסט",
};

export function RunTable({ runs, agents, channels }: RunTableProps) {
  const [selectedRun, setSelectedRun] = useState<ExperimentRun | null>(null);

  function getAgentName(id: string) {
    return agents.find((a) => a.id === id)?.name ?? "—";
  }

  function getChannelName(id: string) {
    return channels.find((c) => c.id === id)?.name ?? "—";
  }

  const sorted = [...runs].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (sorted.length === 0) {
    return (
      <div className="border border-neutral-200 rounded-2xl p-12 bg-white text-center">
        <p className="text-sm text-neutral-400">אין ריצות עדיין</p>
      </div>
    );
  }

  return (
    <>
      <div className="border border-neutral-200 rounded-2xl bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-neutral-50">
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                סוכן
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                ערוץ
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                מודל
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                ספק
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                קלט
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                טוקנים
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                עלות
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                זמן
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                שגיאה
              </TableHead>
              <TableHead className="text-right text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                תאריך
              </TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((run) => (
              <TableRow key={run.id} className="hover:bg-neutral-50/50">
                <TableCell className="text-sm font-medium text-neutral-950">
                  {getAgentName(run.agentId)}
                </TableCell>
                <TableCell className="text-sm text-neutral-600">
                  {getChannelName(run.channelId)}
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-600">
                  {run.model}
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-600">
                  {run.provider}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className="text-[10px] rounded-full px-2 py-0.5"
                  >
                    {INPUT_TYPE_LABELS[run.inputType]}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-700">
                  {(run.inputTokens + run.outputTokens).toLocaleString()}
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-700">
                  ${run.costUsd.toFixed(4)}
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-700">
                  {run.latencyMs.toLocaleString()}ms
                </TableCell>
                <TableCell>
                  {run.error ? (
                    <Badge variant="destructive" className="text-[10px]">
                      שגיאה
                    </Badge>
                  ) : (
                    <span className="text-[10px] text-neutral-300">—</span>
                  )}
                </TableCell>
                <TableCell className="font-mono text-[10px] text-neutral-500">
                  {new Date(run.createdAt).toLocaleDateString("he-IL", {
                    day: "2-digit",
                    month: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => setSelectedRun(run)}
                  >
                    <Eye className="w-3.5 h-3.5 text-neutral-400" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <RunDetailsDrawer
        run={selectedRun}
        agentName={selectedRun ? getAgentName(selectedRun.agentId) : ""}
        channelName={selectedRun ? getChannelName(selectedRun.channelId) : ""}
        onClose={() => setSelectedRun(null)}
      />
    </>
  );
}
