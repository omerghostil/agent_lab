import { v4 as uuid } from "uuid";
import type { MemoryEntry } from "../models/memory-entry";
import { getItems, setItems, STORAGE_KEYS } from "@/lib/storage";

export function saveMemoryFromRun(params: {
  agentId: string;
  runId: string;
  channelId: string;
  content: string;
  source: string;
}): MemoryEntry {
  const entry: MemoryEntry = {
    id: uuid(),
    agentId: params.agentId,
    runId: params.runId,
    channelId: params.channelId,
    type: "raw",
    content: params.content,
    source: params.source,
    createdAt: new Date().toISOString(),
  };

  const entries = getItems<MemoryEntry>(STORAGE_KEYS.MEMORY_ENTRIES);
  entries.push(entry);
  setItems(STORAGE_KEYS.MEMORY_ENTRIES, entries);

  return entry;
}

export function saveSummary(params: {
  agentId: string;
  channelId: string;
  summary: string;
}): MemoryEntry {
  const entry: MemoryEntry = {
    id: uuid(),
    agentId: params.agentId,
    runId: "",
    channelId: params.channelId,
    type: "summary",
    content: params.summary,
    source: "manual_summary",
    createdAt: new Date().toISOString(),
  };

  const entries = getItems<MemoryEntry>(STORAGE_KEYS.MEMORY_ENTRIES);
  entries.push(entry);
  setItems(STORAGE_KEYS.MEMORY_ENTRIES, entries);

  return entry;
}

export function getAgentMemory(agentId: string): MemoryEntry[] {
  return getItems<MemoryEntry>(STORAGE_KEYS.MEMORY_ENTRIES)
    .filter((e) => e.agentId === agentId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}
