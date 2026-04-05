"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

interface RunDetailsDrawerProps {
  run: ExperimentRun | null;
  agentName: string;
  channelName: string;
  onClose: () => void;
}

const INPUT_TYPE_LABELS: Record<ExperimentRun["inputType"], string> = {
  camera: "מצלמה",
  upload: "העלאה",
  text_only: "טקסט בלבד",
};

export function RunDetailsDrawer({
  run,
  agentName,
  channelName,
  onClose,
}: RunDetailsDrawerProps) {
  if (!run) return null;

  const formattedDate = new Date(run.createdAt).toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <Sheet open={!!run} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="left" className="w-[400px] sm:w-[500px]">
        <SheetHeader>
          <SheetTitle className="text-lg font-bold text-neutral-950">
            פרטי ריצה
          </SheetTitle>
          <SheetDescription className="font-mono text-[10px]">
            {run.id}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-4">
          <div className="space-y-6 pb-8">
            <Section title="מטא-דאטה">
              <Row label="סוכן" value={agentName} />
              <Row label="ערוץ" value={channelName} />
              <Row label="ספק" value={run.provider} mono />
              <Row label="מודל" value={run.model} mono />
              <Row label="סוג קלט" value={INPUT_TYPE_LABELS[run.inputType]} />
              <Row label="תאריך" value={formattedDate} />
            </Section>

            <Separator />

            <Section title="פרמטרים">
              <Row label="טמפרטורה" value={run.temperature.toString()} mono />
              <Row
                label="מקס טוקני פלט"
                value={run.maxOutputTokens.toLocaleString()}
                mono
              />
            </Section>

            <Separator />

            <Section title="שימוש">
              <Row
                label="טוקני קלט"
                value={run.inputTokens.toLocaleString()}
                mono
              />
              <Row
                label="טוקני פלט"
                value={run.outputTokens.toLocaleString()}
                mono
              />
              <Row label="עלות" value={`$${run.costUsd.toFixed(6)}`} mono />
              <Row
                label="זמן תגובה"
                value={`${run.latencyMs.toLocaleString()}ms`}
                mono
              />
            </Section>

            <Separator />

            {run.inputText && (
              <>
                <Section title="קלט">
                  <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap bg-neutral-50 rounded-xl p-4">
                    {run.inputText}
                  </p>
                </Section>
                <Separator />
              </>
            )}

            <Section title="תשובה">
              {run.error ? (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <Badge variant="destructive" className="mb-2 text-[10px]">
                    שגיאה
                  </Badge>
                  <p className="text-sm text-red-700">{run.error}</p>
                </div>
              ) : (
                <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap bg-neutral-50 rounded-xl p-4">
                  {run.response}
                </p>
              )}
            </Section>

            <Separator />

            <Section title="זיכרון">
              <Row
                label="נשמר לזיכרון"
                value={run.memorySaved ? "כן" : "לא"}
              />
              {run.memoryEntryId && (
                <Row label="מזהה זיכרון" value={run.memoryEntryId} mono />
              )}
            </Section>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
        {title}
      </span>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-neutral-500">{label}</span>
      <span
        className={
          mono
            ? "font-mono text-[10px] text-neutral-700"
            : "text-xs text-neutral-700"
        }
      >
        {value}
      </span>
    </div>
  );
}
