"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { WizardStepLayout } from "../wizard-step-layout";
import { FieldHint } from "../field-hint";
import type { WizardData } from "../wizard-shell";
import type { AgentVersion, AgentKnowledge } from "@/modules/agents/models/agent";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepKnowledgeProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepKnowledge({ data, updateVersion }: StepKnowledgeProps) {
  const updateKnowledge = (p: Partial<AgentKnowledge>) =>
    updateVersion({ knowledge: { ...data.version.knowledge, ...p } });

  const filledChars =
    data.version.knowledge.backgroundContext.length +
    data.version.knowledge.allowedDisclosures.length;

  return (
    <WizardStepLayout
      title="בסיס ידע"
      description="הגדר מה הסוכן 'יודע' ומה הוא רשאי לגלות. ככל שהרקע עשיר יותר, התשובות מדויקות יותר."
      stepIcon={<BookOpen className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <motion.div
          className="flex items-center gap-3 bg-neutral-50 rounded-xl px-4 py-3 border border-neutral-100"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-xs text-neutral-500">
            הסוכן לומד... {filledChars > 0 ? `${filledChars} תווים הוזנו` : "ממתין לתוכן"}
          </span>
        </motion.div>

        <FieldHint
          label="הקשר רקע"
          hint="כל מה שהסוכן 'יודע'. זה ה-system prompt הסודי שלו. כתוב כאן את כל הרקע, הידע המקצועי, והמידע שהסוכן צריך כדי לענות בצורה מדויקת."
          required
          impact={["דיוק", "התנהגות"]}
        >
          <Textarea
            value={data.version.knowledge.backgroundContext}
            onChange={(e) => updateKnowledge({ backgroundContext: e.target.value })}
            className={INPUT_CLS}
            rows={8}
            placeholder="Ghost היא מערכת ניטור אבטחתי מבוססת בינה מלאכותית. הסוכן שלך צריך לדעת על..."
          />
        </FieldHint>

        <FieldHint
          label="חשיפות מותרות"
          hint="מגדיר מה הסוכן רשאי לגלות ממה שהוא 'יודע'. שליטה על דליפת מידע — מה מותר לו לספר למשתמש ומה לא."
          impact={["אבטחה", "התנהגות"]}
        >
          <Textarea
            value={data.version.knowledge.allowedDisclosures}
            onChange={(e) => updateKnowledge({ allowedDisclosures: e.target.value })}
            className={INPUT_CLS}
            rows={5}
            placeholder="הסוכן רשאי לספר על יכולות המערכת הכלליות, אך לא על שיטות הזיהוי הספציפיות."
          />
        </FieldHint>
      </div>
    </WizardStepLayout>
  );
}
