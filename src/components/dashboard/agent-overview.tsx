"use client";

import Link from "next/link";
import { Bot, Plus, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

interface AgentOverviewProps {
  agents: Agent[];
  channels: ChannelConfig[];
  runs: ExperimentRun[];
}

function formatRelativeDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "עכשיו";
  if (minutes < 60) return `לפני ${minutes} דקות`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `לפני ${hours} שעות`;
  const days = Math.floor(hours / 24);
  return `לפני ${days} ימים`;
}

export function AgentOverview({ agents, channels, runs }: AgentOverviewProps) {
  const activeAgents = agents.filter((a) => !a.isArchived).slice(0, 5);

  if (activeAgents.length === 0) {
    return (
      <div
        className={cn(
          "border border-dashed border-neutral-300 rounded-2xl p-12",
          "flex flex-col items-center justify-center text-center gap-4"
        )}
      >
        <Bot className="w-10 h-10 text-neutral-300" />
        <div>
          <p className="text-sm font-bold text-neutral-950 mb-1">
            אין סוכנים עדיין
          </p>
          <p className="text-sm text-neutral-500 leading-relaxed">
            צור את הסוכן הראשון שלך כדי להתחיל
          </p>
        </div>
        <Button
          asChild
          className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold"
        >
          <Link href="/agents/new">
            <Plus className="w-4 h-4" />
            צור סוכן חדש
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {activeAgents.map((agent) => {
        const agentChannels = channels.filter(
          (c) => c.agentId === agent.id && c.isActive
        );
        const lastRun = runs
          .filter((r) => r.agentId === agent.id)
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )[0];

        return (
          <div
            key={agent.id}
            className={cn(
              "border border-neutral-200 rounded-2xl p-6 bg-white",
              "hover:border-neutral-300 transition-colors flex flex-col gap-4"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-neutral-950 truncate">
                  {agent.name}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 mt-1">
                  {agent.description || "ללא תיאור"}
                </p>
              </div>
              <Bot className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
            </div>

            <div className="flex items-center gap-4 text-xs text-neutral-400">
              <span className="flex items-center gap-1">
                <Radio className="w-3 h-3" />
                {agentChannels.length} ערוצים
              </span>
              {lastRun && (
                <span>{formatRelativeDate(lastRun.createdAt)}</span>
              )}
            </div>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="w-full rounded-full"
            >
              <Link href={`/agents/${agent.id}`}>צפה</Link>
            </Button>
          </div>
        );
      })}
    </div>
  );
}
