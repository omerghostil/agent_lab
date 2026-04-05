"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { ChatList } from "./chat-list";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ChatSession } from "@/modules/chats/models/chat-session";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

export function ChatHubLayout() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);
  const [sessions, setSessions] = useState<ChatSession[]>([]);

  const [filterAgent, setFilterAgent] = useState("all");
  const [filterChannel, setFilterChannel] = useState("all");
  const [filterProvider, setFilterProvider] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS));
    setChannels(getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS));
    setSessions(getItems<ChatSession>(STORAGE_KEYS.CHAT_SESSIONS));
  }, []);

  const agentsMap = useMemo(
    () => new Map(agents.map((a) => [a.id, a])),
    [agents]
  );

  const channelsMap = useMemo(
    () => new Map(channels.map((c) => [c.id, c])),
    [channels]
  );

  const uniqueProviders = useMemo(
    () => [...new Set(channels.map((c) => c.provider))],
    [channels]
  );

  const filteredSessions = useMemo(() => {
    return sessions
      .filter((s) => {
        if (filterAgent !== "all" && s.agentId !== filterAgent) return false;
        if (filterChannel !== "all" && s.channelId !== filterChannel)
          return false;
        if (filterStatus !== "all" && s.status !== filterStatus) return false;
        if (filterProvider !== "all") {
          const ch = channelsMap.get(s.channelId);
          if (!ch || ch.provider !== filterProvider) return false;
        }
        return true;
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  }, [sessions, filterAgent, filterChannel, filterProvider, filterStatus, channelsMap]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Select value={filterAgent} onValueChange={setFilterAgent}>
          <SelectTrigger className="min-w-[140px]">
            <SelectValue placeholder="סוכן" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הסוכנים</SelectItem>
            {agents.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterChannel} onValueChange={setFilterChannel}>
          <SelectTrigger className="min-w-[140px]">
            <SelectValue placeholder="ערוץ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הערוצים</SelectItem>
            {channels.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterProvider} onValueChange={setFilterProvider}>
          <SelectTrigger className="min-w-[120px]">
            <SelectValue placeholder="ספק" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הספקים</SelectItem>
            {uniqueProviders.map((p) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="min-w-[120px]">
            <SelectValue placeholder="סטטוס" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הסטטוסים</SelectItem>
            <SelectItem value="active">פעיל</SelectItem>
            <SelectItem value="closed">סגור</SelectItem>
            <SelectItem value="error">שגיאה</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex-1" />

        <Link
          href="/playground"
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium",
            "bg-neutral-950 text-white hover:bg-neutral-800 rounded-full transition-colors"
          )}
        >
          <Plus className="w-4 h-4" />
          שיחה חדשה
        </Link>
      </div>

      <ChatList
        sessions={filteredSessions}
        agentsMap={agentsMap}
        channelsMap={channelsMap}
      />
    </div>
  );
}
