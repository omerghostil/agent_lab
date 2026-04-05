"use client";

import { motion } from "framer-motion";
import { Shield, Lock } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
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
import type { AgentVersion, AgentSecurityPolicy } from "@/modules/agents/models/agent";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

const LEVELS = [
  { value: "open", label: "פתוח", desc: "הסוכן דובר בחופשיות" },
  { value: "restricted", label: "מוגבל", desc: "מסנן מידע רגיש" },
  { value: "classified", label: "מסווג", desc: "מינימום חשיפה" },
] as const;

interface StepSecurityProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepSecurity({ data, updateVersion }: StepSecurityProps) {
  const update = (p: Partial<AgentSecurityPolicy>) =>
    updateVersion({ securityPolicy: { ...data.version.securityPolicy, ...p } });

  const level = data.version.securityPolicy.confidentialityLevel;
  const lockScale = level === "open" ? 0.8 : level === "restricted" ? 1 : 1.2;

  return (
    <WizardStepLayout
      title="אבטחה"
      description="הגדר את רמת הסודיות, צנזור לוגים וגבולות מידע. קריטי למערכות רגישות."
      stepIcon={<Shield className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-center py-3">
          <motion.div
            animate={{ scale: lockScale }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Lock
              className={cn(
                "w-10 h-10 transition-colors duration-500",
                level === "open"
                  ? "text-neutral-300"
                  : level === "restricted"
                  ? "text-amber-500"
                  : "text-red-500"
              )}
              strokeWidth={1.5}
            />
          </motion.div>
        </div>

        <FieldHint
          label="רמת סודיות"
          hint="Open = הסוכן דובר בחופשיות. Restricted = מסנן מידע רגיש ומגביל חשיפות. Classified = מצב מחמיר ביותר — מינימום חשיפה."
          required
          impact={["אבטחה"]}
        >
          <div className="grid grid-cols-3 gap-3">
            {LEVELS.map((l) => (
              <button
                key={l.value}
                type="button"
                onClick={() => update({ confidentialityLevel: l.value })}
                className={cn(
                  "border rounded-xl p-3 text-right transition-all",
                  level === l.value
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white hover:border-neutral-300"
                )}
              >
                <div className="text-xs font-bold">{l.label}</div>
                <div className="text-[10px] opacity-70 mt-1">{l.desc}</div>
              </button>
            ))}
          </div>
        </FieldHint>

        <FieldHint
          label="צנזור לוגים"
          hint="כשמופעל, המערכת מסננת מידע רגיש מהלוגים. חשוב כשנתונים עוברים דרך APIs חיצוניים."
          impact={["אבטחה"]}
        >
          <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={data.version.securityPolicy.redactLogs}
              onChange={(e) => update({ redactLogs: e.target.checked })}
              className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
            />
            <span className="text-xs text-neutral-700">
              {data.version.securityPolicy.redactLogs ? "צנזור מופעל" : "צנזור כבוי"}
            </span>
          </label>
        </FieldHint>

        <FieldHint
          label="גבול מידע מקסימלי"
          hint="הגדר את גבול המידע שהסוכן רשאי לחשוף. כל מה שמעבר לגבול — לא ייאמר בשום מצב."
          impact={["אבטחה", "התנהגות"]}
        >
          <Textarea
            value={data.version.securityPolicy.maxInfoBoundary}
            onChange={(e) => update({ maxInfoBoundary: e.target.value })}
            className={INPUT_CLS}
            rows={4}
            placeholder="הסוכן לא יחשוף שמות, מיקומים מדויקים או שיטות מבצעיות."
          />
        </FieldHint>
      </div>
    </WizardStepLayout>
  );
}
