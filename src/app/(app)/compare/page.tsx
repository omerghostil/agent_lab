"use client";

import { useEffect, useState } from "react";
import { GitCompare } from "lucide-react";
import { CompareRunForm } from "@/components/compare/compare-run-form";
import {
  CompareResults,
  type CompareResult,
} from "@/components/compare/compare-results";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

export default function ComparePage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);
  const [results, setResults] = useState<CompareResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS));
    setChannels(getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS));
    setIsLoaded(true);
  }, []);

  function handleRun(
    slots: { agentId: string; channelId: string }[],
    inputText: string,
    _imageFile?: File
  ) {
    setIsRunning(true);

    const simulated: CompareResult[] = slots.map((slot) => {
      const agent = agents.find((a) => a.id === slot.agentId);
      const channel = channels.find((c) => c.id === slot.channelId);
      return {
        agentName: agent?.name ?? "לא ידוע",
        channelName: channel?.name ?? "לא ידוע",
        model: channel?.model ?? "—",
        provider: channel?.provider ?? "—",
        response: `תשובת הדמיה עבור: "${inputText}"`,
        inputTokens: Math.floor(Math.random() * 500) + 100,
        outputTokens: Math.floor(Math.random() * 800) + 200,
        costUsd: Math.random() * 0.05,
        latencyMs: Math.floor(Math.random() * 3000) + 500,
      };
    });

    setTimeout(() => {
      setResults(simulated);
      setIsRunning(false);
    }, 1500);
  }

  if (!isLoaded) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-48 bg-neutral-100 rounded" />
          <div className="h-64 bg-neutral-100 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32 space-y-10">
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 inline-flex items-center gap-1.5">
          <GitCompare className="w-3 h-3" />
          מעבדת השוואה
        </span>
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 mt-4">
          מעבדת השוואה
        </h2>
        <p className="text-sm text-neutral-500 mt-2">
          בחר סוכנים וערוצים, שלח שאלה או תמונה, והשווה תוצאות זו לצד זו
        </p>
      </div>

      <CompareRunForm
        agents={agents}
        channels={channels}
        onRun={handleRun}
        isRunning={isRunning}
      />

      <CompareResults results={results} />
    </div>
  );
}
