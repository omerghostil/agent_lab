"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { MemoryEntry } from "@/modules/memory/models/memory-entry";

interface MemorySummaryCardProps {
  entry: MemoryEntry;
}

const TYPE_LABELS: Record<MemoryEntry["type"], string> = {
  raw: "גולמי",
  summary: "סיכום",
  insight: "תובנה",
};

const TYPE_COLORS: Record<MemoryEntry["type"], string> = {
  raw: "bg-neutral-200 text-neutral-700",
  summary: "bg-neutral-100 text-neutral-600",
  insight: "bg-neutral-50 text-neutral-500 border border-neutral-200",
};

export function MemorySummaryCard({ entry }: MemorySummaryCardProps) {
  const formattedDate = new Date(entry.createdAt).toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="border border-neutral-200 rounded-2xl p-6 bg-white hover:border-neutral-300 transition-colors">
      <div className="flex items-start justify-between gap-4 mb-3">
        <Badge
          className={cn(
            "text-[10px] uppercase tracking-[0.2em] font-bold rounded-full px-3 py-1 border-0",
            TYPE_COLORS[entry.type]
          )}
        >
          {TYPE_LABELS[entry.type]}
        </Badge>
        <span className="font-mono text-[10px] text-neutral-400 shrink-0">
          {formattedDate}
        </span>
      </div>

      <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap">
        {entry.content}
      </p>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-400 font-bold">
          מקור:
        </span>
        <span className="font-mono text-[10px] text-neutral-500">
          {entry.source}
        </span>
      </div>
    </div>
  );
}
