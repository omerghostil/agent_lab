"use client";

import { useEffect, useMemo, useState } from "react";
import { History, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RunTable } from "@/components/runs/run-table";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

export default function RunsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [channels, setChannels] = useState<ChannelConfig[]>([]);
  const [runs, setRuns] = useState<ExperimentRun[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [filterAgent, setFilterAgent] = useState("all");
  const [filterProvider, setFilterProvider] = useState("all");
  const [filterInputType, setFilterInputType] = useState("all");

  useEffect(() => {
    setAgents(getItems<Agent>(STORAGE_KEYS.AGENTS));
    setChannels(getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS));
    setRuns(getItems<ExperimentRun>(STORAGE_KEYS.EXPERIMENT_RUNS));
    setIsLoaded(true);
  }, []);

  const filteredRuns = useMemo(() => {
    let result = runs;
    if (filterAgent !== "all") {
      result = result.filter((r) => r.agentId === filterAgent);
    }
    if (filterProvider !== "all") {
      result = result.filter((r) => r.provider === filterProvider);
    }
    if (filterInputType !== "all") {
      result = result.filter((r) => r.inputType === filterInputType);
    }
    return result;
  }, [runs, filterAgent, filterProvider, filterInputType]);

  const uniqueProviders = useMemo(
    () => [...new Set(runs.map((r) => r.provider))],
    [runs]
  );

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
          <History className="w-3 h-3" />
          היסטוריית ריצות
        </span>
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 mt-4">
          היסטוריית ריצות
        </h2>
        <p className="text-sm text-neutral-500 mt-2">
          כל הריצות שבוצעו — סינון, חיפוש וצפייה בפרטים
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-neutral-400">
          <Filter className="w-3.5 h-3.5" />
          <span className="text-[10px] uppercase tracking-wider font-bold">
            סינון
          </span>
        </div>

        <Select value={filterAgent} onValueChange={setFilterAgent}>
          <SelectTrigger className="w-40">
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

        <Select value={filterProvider} onValueChange={setFilterProvider}>
          <SelectTrigger className="w-36">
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

        <Select value={filterInputType} onValueChange={setFilterInputType}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="סוג קלט" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הסוגים</SelectItem>
            <SelectItem value="camera">מצלמה</SelectItem>
            <SelectItem value="upload">העלאה</SelectItem>
            <SelectItem value="text_only">טקסט בלבד</SelectItem>
          </SelectContent>
        </Select>

        <span className="text-xs text-neutral-400 mr-auto">
          {filteredRuns.length} ריצות
        </span>
      </div>

      <RunTable runs={filteredRuns} agents={agents} channels={channels} />
    </div>
  );
}
