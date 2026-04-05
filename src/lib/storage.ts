/**
 * שכבת persistence לוקאלית מבוססת localStorage.
 * ב-MVP אין מסד נתונים חיצוני — כל הנתונים נשמרים בדפדפן.
 */

const PREFIX = "ghost-lab:";

export function getItems<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(`${PREFIX}${key}`);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function setItems<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(items));
}

export function getItem<T>(key: string, id: string): T | undefined {
  const items = getItems<T & { id: string }>(key);
  return items.find((item) => item.id === id) as T | undefined;
}

export function upsertItem<T extends { id: string }>(key: string, item: T): void {
  const items = getItems<T>(key);
  const index = items.findIndex((i) => i.id === item.id);
  if (index >= 0) {
    items[index] = item;
  } else {
    items.push(item);
  }
  setItems(key, items);
}

export function removeItem<T extends { id: string }>(key: string, id: string): void {
  const items = getItems<T>(key);
  setItems(
    key,
    items.filter((i) => i.id !== id)
  );
}

export const STORAGE_KEYS = {
  AGENTS: "agents",
  AGENT_VERSIONS: "agent-versions",
  CHANNELS: "channels",
  CHAT_SESSIONS: "chat-sessions",
  EXPERIMENT_RUNS: "experiment-runs",
  MEMORY_ENTRIES: "memory-entries",
  USAGE_SNAPSHOTS: "usage-snapshots",
  INPUT_ASSETS: "input-assets",
  API_KEYS: "api-keys",
} as const;
