"use client";

import Link from "next/link";
import { MessageSquare, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatUsageCard } from "./chat-usage-card";
import type { ChatSession } from "@/modules/chats/models/chat-session";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface ChatListProps {
  sessions: ChatSession[];
  agentsMap: Map<string, Agent>;
  channelsMap: Map<string, ChannelConfig>;
}

const STATUS_CONFIG: Record<string, { label: string; dotColor: string }> = {
  active: { label: "פעיל", dotColor: "bg-emerald-500" },
  closed: { label: "סגור", dotColor: "bg-neutral-400" },
  error: { label: "שגיאה", dotColor: "bg-red-500" },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ChatList({ sessions, agentsMap, channelsMap }: ChatListProps) {
  if (sessions.length === 0) {
    return (
      <div className="border border-dashed border-neutral-200 rounded-2xl p-12 flex flex-col items-center gap-3">
        <MessageSquare className="w-8 h-8 text-neutral-300" />
        <p className="text-sm text-neutral-400">אין שיחות להצגה</p>
        <p className="text-xs text-neutral-300">
          התחל שיחה חדשה מה-Playground
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {sessions.map((session) => {
        const agent = agentsMap.get(session.agentId);
        const channel = channelsMap.get(session.channelId);
        const statusCfg = STATUS_CONFIG[session.status] ?? STATUS_CONFIG.closed;

        return (
          <div
            key={session.id}
            className="border border-neutral-200 rounded-2xl p-6 bg-white hover:border-neutral-300 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-neutral-950 truncate">
                    {agent?.name ?? "סוכן לא ידוע"}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                    {channel?.name ?? "ערוץ לא ידוע"}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 truncate">
                  {session.title || "שיחה ללא כותרת"}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1.5">
                  <div
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      statusCfg.dotColor
                    )}
                  />
                  <span className="text-xs text-neutral-500">
                    {statusCfg.label}
                  </span>
                </div>
                <Link
                  href={`/playground?session=${session.id}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium",
                    "bg-neutral-950 text-white hover:bg-neutral-800 rounded-full transition-colors"
                  )}
                >
                  <ExternalLink className="w-3 h-3" />
                  פתח
                </Link>
              </div>
            </div>

            <ChatUsageCard session={session} channel={channel} />

            <div className="mt-3 flex justify-end">
              <span className="font-mono text-[10px] text-neutral-400">
                {formatDate(session.updatedAt)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
