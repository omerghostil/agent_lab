"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WizardStepLayout } from "../wizard-step-layout";
import { FieldHint } from "../field-hint";
import { cn } from "@/lib/utils";
import type { WizardData } from "../wizard-shell";
import type { AgentVersion, AgentModelConfig } from "@/modules/agents/models/agent";
import { DEFAULT_PROVIDERS } from "@/modules/providers/models/provider-profile";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepModelProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepModel({ data, updateVersion }: StepModelProps) {
  const update = (p: Partial<AgentModelConfig>) =>
    updateVersion({ modelConfig: { ...data.version.modelConfig, ...p } });

  const selectedProvider = DEFAULT_PROVIDERS.find(
    (p) => p.model === data.version.modelConfig.model
  );

  return (
    <WizardStepLayout
      title="מודל ותקציב"
      description="בחר את הספק, המודל והתקציב. זה קובע את איכות התשובות, המהירות והעלות."
      stepIcon={<Cpu className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {DEFAULT_PROVIDERS.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => update({ provider: p.provider, model: p.model })}
              className={cn(
                "border rounded-xl p-3 text-right transition-all",
                data.version.modelConfig.model === p.model
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-200 bg-white hover:border-neutral-300"
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="text-xs font-bold mb-1">{p.displayName}</div>
              <div className="flex items-center gap-1 text-[10px] opacity-70">
                <DollarSign className="w-3 h-3" />
                <span>${p.inputPricePerMToken}/M</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] opacity-70 mt-0.5">
                <Zap className="w-3 h-3" />
                <span>{p.supportsVision ? "Vision" : "טקסט"}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {selectedProvider && (
          <div className="bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs text-neutral-500 leading-relaxed">
            <span className="font-bold text-neutral-700">{selectedProvider.displayName}</span>
            {" — "}
            עד {selectedProvider.maxOutputTokens.toLocaleString()} טוקנים פלט,
            {" "}חלון {(selectedProvider.maxInputTokens / 1000).toLocaleString()}K,
            {" "}timeout {selectedProvider.defaultTimeoutMs / 1000}s
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <FieldHint
            label="ספק גיבוי"
            hint="אם הספק הראשי נכשל (timeout, rate limit), המערכת עוברת אוטומטית לגיבוי. מומלץ לבחור ספק שונה מהראשי."
            impact={["דיוק"]}
          >
            <Select
              value={data.version.modelConfig.fallbackProvider ?? "__none__"}
              onValueChange={(v) =>
                update({
                  fallbackProvider:
                    v === "__none__"
                      ? undefined
                      : (v as AgentModelConfig["provider"]),
                })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">ללא</SelectItem>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="gemini">Gemini</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>

          <FieldHint
            label="מודל גיבוי"
            hint="המודל שישמש במקרה של כשל בספק הראשי. בחר מודל זול יותר כגיבוי לחיסכון בעלויות."
            impact={["עלות"]}
          >
            <Input
              value={data.version.modelConfig.fallbackModel ?? ""}
              onChange={(e) => update({ fallbackModel: e.target.value || undefined })}
              className={INPUT_CLS}
              placeholder="gpt-4o-mini"
            />
          </FieldHint>

          <FieldHint
            label="Timeout (ms)"
            hint="כמה זמן לחכות לתשובה מהספק. 30000 = 30 שניות (מהיר). 120000 = 2 דקות (ניתוחים ארוכים). אם עובר — הריצה נכשלת."
            impact={["התנהגות"]}
          >
            <Input
              type="number"
              value={data.version.modelConfig.timeoutMs}
              onChange={(e) => update({ timeoutMs: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>

          <FieldHint
            label="תקציב ריצה ($)"
            hint="מגבלת עלות לריצה בודדת. אם ריצה חורגת — היא נעצרת. מונע הפתעות בחשבון. 0.5$ = ריצה קצרה."
            required
            impact={["עלות"]}
          >
            <Input
              type="number"
              step="0.1"
              value={data.version.modelConfig.runBudgetUsd}
              onChange={(e) => update({ runBudgetUsd: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>

          <FieldHint
            label="תקציב חודשי ($)"
            hint="גבול הוצאה חודשית כולל לסוכן זה. כשחורגים — המערכת תציג אזהרה."
            required
            impact={["עלות"]}
          >
            <Input
              type="number"
              value={data.version.modelConfig.monthlyBudgetUsd}
              onChange={(e) => update({ monthlyBudgetUsd: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>
        </div>
      </div>
    </WizardStepLayout>
  );
}
