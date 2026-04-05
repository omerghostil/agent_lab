export interface MemoryEntry {
  id: string;
  agentId: string;
  runId: string;
  channelId: string;

  type: "raw" | "summary" | "insight";
  content: string;
  source: string;

  createdAt: string;
}
