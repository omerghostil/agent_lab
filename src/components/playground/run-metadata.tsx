"use client";

import { Cpu, Clock, Coins, Zap, RotateCcw, GitCompare, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

interface RunMetadataProps {
  run: ExperimentRun | null;
  onRerun: () => void;
  onCompare: () => void;
  onSaveMemory: () => void;
}

function MetaRow({ icon: Icon, label, value }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2 text-neutral-500">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs">{label}</span>
      </div>
      <span className="text-xs font-medium text-neutral-800">{value}</span>
    </div>
  );
}

export function RunMetadata({ run, onRerun, onCompare, onSaveMemory }: RunMetadataProps) {
  if (!run) {
    return (
      <div className="text-xs text-neutral-400 text-center py-4">
        אין ריצה נוכחית
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="divide-y divide-neutral-100">
        <MetaRow icon={Cpu} label="מודל" value={run.model} />
        <MetaRow icon={Zap} label="ספק" value={run.provider} />
        <MetaRow icon={Clock} label="השהיה" value={`${run.latencyMs}ms`} />
        <MetaRow
          icon={Coins}
          label="עלות"
          value={`$${run.costUsd.toFixed(6)}`}
        />
        <MetaRow label="טוקנים (קלט)" value={run.inputTokens.toLocaleString()} icon={Zap} />
        <MetaRow label="טוקנים (פלט)" value={run.outputTokens.toLocaleString()} icon={Zap} />
        <MetaRow label="טמפרטורה" value={run.temperature} icon={Cpu} />
        <MetaRow label="מקסימום פלט" value={run.maxOutputTokens.toLocaleString()} icon={Cpu} />
      </div>

      {run.memorySaved && (
        <Badge variant="secondary" className="text-[10px]">
          נשמר לזיכרון
        </Badge>
      )}

      <div className="flex flex-col gap-2 pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onRerun}
          className={cn("w-full justify-start gap-2 text-xs")}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          הרץ שוב
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onCompare}
          className="w-full justify-start gap-2 text-xs"
        >
          <GitCompare className="w-3.5 h-3.5" />
          השווה מול מודל אחר
        </Button>
        {!run.memorySaved && (
          <Button
            variant="outline"
            size="sm"
            onClick={onSaveMemory}
            className="w-full justify-start gap-2 text-xs"
          >
            <Database className="w-3.5 h-3.5" />
            שמור לזיכרון
          </Button>
        )}
      </div>
    </div>
  );
}
