"use client";

import { motion } from "framer-motion";
import { Brain } from "lucide-react";
import { Input } from "@/components/ui/input";
import { WizardStepLayout } from "../wizard-step-layout";
import { FieldHint } from "../field-hint";
import type { WizardData } from "../wizard-shell";
import type { AgentVersion, AgentMemoryPolicy } from "@/modules/agents/models/agent";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepMemoryProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepMemory({ data, updateVersion }: StepMemoryProps) {
  const update = (p: Partial<AgentMemoryPolicy>) =>
    updateVersion({ memoryPolicy: { ...data.version.memoryPolicy, ...p } });

  const dots = Array.from({ length: 5 });

  return (
    <WizardStepLayout
      title="זיכרון"
      description="הגדר איך הסוכן זוכר שיחות קודמות, מתי מסכם ומתי פועל רק מזיכרון."
      stepIcon={<Brain className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-center gap-2 py-3">
          {dots.map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-neutral-300"
              animate={{
                scale: [0.6, 1, 0.6],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            />
          ))}
          <span className="text-xs text-neutral-400 mr-3">ציר זמן זיכרון</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <div className="space-y-4">
            <FieldHint
              label="שמירה אוטומטית"
              hint="כל תשובה נשמרת אוטומטית בציר הזמן של הזיכרון. הסוכן 'זוכר' שיחות קודמות ומשתמש בהן בתשובות הבאות."
              impact={["זיכרון", "דיוק"]}
            >
              <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={data.version.memoryPolicy.autoSave}
                  onChange={(e) => update({ autoSave: e.target.checked })}
                  className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
                />
                <span className="text-xs text-neutral-700">
                  {data.version.memoryPolicy.autoSave ? "מופעל" : "כבוי"}
                </span>
              </label>
            </FieldHint>

            <FieldHint
              label="מצב זיכרון בלבד"
              hint="הסוכן עונה רק מתוך זיכרון מצטבר, בלי קלט חזותי. שימושי לסיכומים ודוחות תקופתיים."
              impact={["התנהגות"]}
            >
              <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={data.version.memoryPolicy.memoryOnlyMode}
                  onChange={(e) => update({ memoryOnlyMode: e.target.checked })}
                  className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
                />
                <span className="text-xs text-neutral-700">
                  {data.version.memoryPolicy.memoryOnlyMode ? "מופעל" : "כבוי"}
                </span>
              </label>
            </FieldHint>
          </div>

          <FieldHint
            label="סף סיכום (מספר הודעות)"
            hint="אחרי כמה הודעות, הסוכן מסכם את הזיכרון לגרסה קומפקטית. 10 = סיכום תכוף ומדויק. 50 = סיכום רחב ומורכב."
            impact={["זיכרון", "עלות"]}
          >
            <Input
              type="number"
              value={data.version.memoryPolicy.summarizeThreshold}
              onChange={(e) => update({ summarizeThreshold: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>
        </div>
      </div>
    </WizardStepLayout>
  );
}
