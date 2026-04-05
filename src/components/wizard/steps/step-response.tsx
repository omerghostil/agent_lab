"use client";

import { MessageSquare } from "lucide-react";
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
import type { WizardData } from "../wizard-shell";
import type { AgentVersion, AgentResponseFormat } from "@/modules/agents/models/agent";
import { cn } from "@/lib/utils";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepResponseProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepResponse({ data, updateVersion }: StepResponseProps) {
  const update = (p: Partial<AgentResponseFormat>) =>
    updateVersion({ responseFormat: { ...data.version.responseFormat, ...p } });

  const temp = data.version.responseFormat.temperature;
  const tempColor =
    temp <= 0.3
      ? "bg-blue-100 text-blue-700"
      : temp <= 0.7
      ? "bg-amber-100 text-amber-700"
      : "bg-red-100 text-red-600";

  return (
    <WizardStepLayout
      title="מבנה תשובה"
      description="הגדר את אופי התשובות — אורך, יצירתיות, ביטחון ופורמט. משפיע ישירות על איכות הפלט."
      stepIcon={<MessageSquare className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3 justify-center">
          <span className="text-xs text-neutral-500">טמפרטורה:</span>
          <span className={cn("text-xs font-bold px-2 py-1 rounded", tempColor)}>
            {temp <= 0.3 ? "מדויק" : temp <= 0.7 ? "מאוזן" : "יצירתי"}
          </span>
          <div className="w-32 h-2 rounded-full bg-neutral-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${(temp / 2) * 100}%`,
                background: `linear-gradient(90deg, #3b82f6, #f59e0b, #ef4444)`,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <FieldHint
            label="תבנית תשובה"
            hint="חופשי = טקסט רגיל. JSON = מבנה מובנה למערכות. נקודות = תמצית. התראה = פורמט alert מבצעי."
            impact={["התנהגות"]}
          >
            <Select
              value={data.version.responseFormat.template}
              onValueChange={(v) =>
                update({ template: v as AgentResponseFormat["template"] })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">חופשי</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="bullet_summary">נקודות</SelectItem>
                <SelectItem value="alert_format">התראה</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>

          <FieldHint
            label="מקסימום טוקנים"
            hint="גבול אורך התשובה. 500 = תמציתי מאוד. 2048 = ניתוח סטנדרטי. 4000+ = ניתוח מעמיק. עלות עולה ליניארית עם האורך."
            required
            impact={["עלות", "דיוק"]}
          >
            <Input
              type="number"
              value={data.version.responseFormat.maxOutputTokens}
              onChange={(e) => update({ maxOutputTokens: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>

          <FieldHint
            label="טמפרטורה"
            hint="0 = תשובות קבועות ומדויקות. 2 = יצירתי ומפתיע. מומלץ 0.2-0.5 לניתוח אבטחה, 0.7-1.0 לייעוץ כללי."
            required
            impact={["דיוק", "התנהגות"]}
          >
            <Input
              type="number"
              step="0.1"
              min="0"
              max="2"
              value={data.version.responseFormat.temperature}
              onChange={(e) => update({ temperature: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>

          <FieldHint
            label="סף ביטחון מינימלי"
            hint="הסוכן יציין אם הוא לא בטוח. 0.8 = ידווח רק על דברים שהוא בטוח בהם ב-80%+. 0.5 = ידווח גם על תחושות."
            impact={["דיוק"]}
          >
            <Input
              type="number"
              step="0.1"
              min="0"
              max="1"
              value={data.version.responseFormat.minConfidence}
              onChange={(e) => update({ minConfidence: Number(e.target.value) })}
              className={INPUT_CLS}
            />
          </FieldHint>

          <FieldHint
            label="מדיניות שאלות המשך"
            hint="'תמיד שאל' = הסוכן מבקש הבהרה לפני כל תשובה. 'כשלא בטוח' = שואל רק כשחסר לו מידע. 'לעולם אל תשאל' = תמיד עונה ישירות."
            impact={["התנהגות"]}
          >
            <Select
              value={data.version.responseFormat.followUpPolicy}
              onValueChange={(v) =>
                update({ followUpPolicy: v as AgentResponseFormat["followUpPolicy"] })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="always_ask">תמיד שאל</SelectItem>
                <SelectItem value="ask_when_uncertain">שאל כשלא בטוח</SelectItem>
                <SelectItem value="never_ask">לעולם אל תשאל</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>
        </div>
      </div>
    </WizardStepLayout>
  );
}
