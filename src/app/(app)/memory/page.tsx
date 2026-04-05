"use client";

import { useEffect, useMemo, useState } from "react";
import { Brain } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MemoryTimeline } from "@/components/memory/memory-timeline";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";
import type { MemoryEntry } from "@/modules/memory/models/memory-entry";

export default function MemoryPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [entries, setEntries] = useState<MemoryEntry[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("all");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS));
    setEntries(getItems<MemoryEntry>(STORAGE_KEYS.MEMORY_ENTRIES));
    setIsLoaded(true);
  }, []);

  const filteredEntries = useMemo(() => {
    if (selectedAgentId === "all") return entries;
    return entries.filter((e) => e.agentId === selectedAgentId);
  }, [entries, selectedAgentId]);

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
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 inline-flex items-center gap-1.5">
            <Brain className="w-3 h-3" />
            ציר זמן זיכרון
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 mt-4">
            ציר זמן זיכרון
          </h2>
          <p className="text-sm text-neutral-500 mt-2">
            כל רשומות הזיכרון של הסוכנים — גולמי, סיכום ותובנה
          </p>
        </div>

        <Select value={selectedAgentId} onValueChange={setSelectedAgentId}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="סנן לפי סוכן" />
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
      </div>

      <MemoryTimeline entries={filteredEntries} />
    </div>
  );
}
