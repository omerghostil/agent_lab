"use client";

import { cn } from "@/lib/utils";
import { Brain } from "lucide-react";
import { MemorySummaryCard } from "./memory-summary-card";
import type { MemoryEntry } from "@/modules/memory/models/memory-entry";

interface MemoryTimelineProps {
  entries: MemoryEntry[];
}

const TYPE_DOT_COLORS: Record<MemoryEntry["type"], string> = {
  raw: "bg-neutral-400",
  summary: "bg-neutral-300",
  insight: "bg-neutral-200 border-2 border-neutral-400",
};

export function MemoryTimeline({ entries }: MemoryTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="border border-neutral-200 rounded-2xl p-12 bg-white text-center">
        <Brain className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
        <p className="text-sm text-neutral-400">
          אין רשומות זיכרון עדיין
        </p>
      </div>
    );
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="relative">
      <div className="absolute top-0 bottom-0 right-4 w-px bg-neutral-200" />

      <div className="space-y-6">
        {sorted.map((entry) => (
          <div key={entry.id} className="relative pr-12">
            <div
              className={cn(
                "absolute right-2 top-8 w-5 h-5 rounded-full z-10",
                TYPE_DOT_COLORS[entry.type]
              )}
            />
            <MemorySummaryCard entry={entry} />
          </div>
        ))}
      </div>
    </div>
  );
}
