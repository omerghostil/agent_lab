"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Bot, ArrowLeft, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent, AgentVersion } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

export default function AgentsPage() {
  const router = useRouter();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS).filter((a) => !a.isArchived));
    setChannels(getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS));
  }, []);

  const channelCountFor = (agentId: string) =>
    channels.filter((c) => c.agentId === agentId).length;

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              Agent Studio
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-1">
              סטודיו סוכנים
            </h2>
          </div>
          <Button
            onClick={() => router.push("/agents/new")}
            className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold"
          >
            <Plus className="w-4 h-4" />
            צור סוכן חדש
          </Button>
        </div>

        {agents.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-neutral-200 rounded-2xl">
            <Bot className="w-12 h-12 mx-auto text-neutral-300 mb-4" />
            <p className="text-neutral-500 mb-6">
              עדיין לא נוצרו סוכנים. צור את הסוכן הראשון שלך.
            </p>
            <Button
              onClick={() => router.push("/agents/new")}
              className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold"
            >
              <Plus className="w-4 h-4" />
              צור סוכן חדש
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="border border-neutral-200 rounded-2xl p-6 bg-white hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start gap-3 mb-4">
                  {agent.avatarUrl ? (
                    <img
                      src={agent.avatarUrl}
                      alt={agent.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-neutral-400" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold truncate">{agent.name}</h3>
                    <p className="text-xs text-neutral-500 line-clamp-2 mt-0.5">
                      {agent.description || "ללא תיאור"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4 text-xs text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Radio className="w-3.5 h-3.5" />
                    {channelCountFor(agent.id)} ערוצים
                  </span>
                  <span>
                    v{getItems<AgentVersion>(STORAGE_KEYS.AGENT_VERSIONS)
                      .find((v) => v.id === agent.currentVersionId)?.versionNumber ?? 1}
                  </span>
                </div>

                <Button
                  variant="outline"
                  onClick={() => router.push(`/agents/${agent.id}`)}
                  className="rounded-full text-xs border-neutral-300 text-neutral-600 hover:bg-neutral-50 w-full h-9"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  ערוך
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
