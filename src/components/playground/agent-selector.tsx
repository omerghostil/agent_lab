"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";

interface AgentSelectorProps {
  value: string;
  onChange: (agentId: string) => void;
}

export function AgentSelector({ value, onChange }: AgentSelectorProps) {
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    const loaded = getItems<Agent>(STORAGE_KEYS.AGENTS).filter(
      (a) => !a.isArchived
    );
    setAgents(loaded);
  }, []);

  if (agents.length === 0) {
    return (
      <p className="text-xs text-neutral-400">אין סוכנים זמינים</p>
    );
  }

  return (
    <Select value={value} onValueChange={onChange} dir="rtl">
      <SelectTrigger className="w-full bg-white border-neutral-200 text-sm">
        <SelectValue placeholder="בחר סוכן" />
      </SelectTrigger>
      <SelectContent>
        {agents.map((agent) => (
          <SelectItem key={agent.id} value={agent.id}>
            {agent.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
