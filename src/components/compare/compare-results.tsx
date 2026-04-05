"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, Coins, Zap } from "lucide-react";

export interface CompareResult {
  agentName: string;
  channelName: string;
  model: string;
  provider: string;
  response: string;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  latencyMs: number;
  error?: string;
}

interface CompareResultsProps {
  results: CompareResult[];
}

export function CompareResults({ results }: CompareResultsProps) {
  if (results.length === 0) return null;

  const minLatency = Math.min(...results.map((r) => r.latencyMs));
  const minCost = Math.min(...results.map((r) => r.costUsd));

  return (
    <div className="space-y-4">
      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
        תוצאות השוואה
      </span>
      <div
        className={cn(
          "grid gap-4",
          results.length === 2 && "grid-cols-1 md:grid-cols-2",
          results.length === 3 && "grid-cols-1 md:grid-cols-3"
        )}
      >
        {results.map((result, index) => (
          <div
            key={index}
            className="border border-neutral-200 rounded-2xl p-6 bg-white hover:border-neutral-300 transition-colors flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-neutral-950">
                  {result.agentName}
                </h4>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {result.channelName}
                </p>
              </div>
              <Badge
                variant="outline"
                className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border-neutral-200 rounded-full px-3 py-1"
              >
                {result.provider}/{result.model}
              </Badge>
            </div>

            <Separator className="mb-4" />

            {result.error ? (
              <div className="flex-1 bg-red-50 border border-red-100 rounded-xl p-4 text-sm text-red-700">
                {result.error}
              </div>
            ) : (
              <ScrollArea className="flex-1 max-h-64">
                <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap">
                  {result.response}
                </p>
              </ScrollArea>
            )}

            <Separator className="my-4" />

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center gap-1 text-neutral-400">
                  <Zap className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">
                    טוקנים
                  </span>
                </div>
                <span className="font-mono text-[10px] text-neutral-700">
                  {(result.inputTokens + result.outputTokens).toLocaleString()}
                </span>
              </div>

              <div className="text-center space-y-1">
                <div className="flex items-center justify-center gap-1 text-neutral-400">
                  <Coins className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">
                    עלות
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    result.costUsd === minCost && results.length > 1
                      ? "text-green-600 font-bold"
                      : "text-neutral-700"
                  )}
                >
                  ${result.costUsd.toFixed(4)}
                </span>
              </div>

              <div className="text-center space-y-1">
                <div className="flex items-center justify-center gap-1 text-neutral-400">
                  <Clock className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">
                    זמן
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    result.latencyMs === minLatency && results.length > 1
                      ? "text-green-600 font-bold"
                      : "text-neutral-700"
                  )}
                >
                  {result.latencyMs.toLocaleString()}ms
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
