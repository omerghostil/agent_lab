"use client";

import { motion } from "framer-motion";
import { Camera, Eye } from "lucide-react";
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
import type { AgentVersion, AgentImagePolicy } from "@/modules/agents/models/agent";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

const SUPPORTED_INPUT_OPTIONS = [
  { value: "camera" as const, label: "מצלמה" },
  { value: "upload" as const, label: "העלאת קובץ" },
  { value: "text_only" as const, label: "טקסט בלבד" },
];

interface StepImagePolicyProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepImagePolicy({ data, updateVersion }: StepImagePolicyProps) {
  const update = (p: Partial<AgentImagePolicy>) =>
    updateVersion({ imagePolicy: { ...data.version.imagePolicy, ...p } });

  const toggleInput = (val: "camera" | "upload" | "text_only") => {
    const curr = data.version.imagePolicy.supportedInputs;
    update({
      supportedInputs: curr.includes(val)
        ? curr.filter((v) => v !== val)
        : [...curr, val],
    });
  };

  return (
    <WizardStepLayout
      title="ניתוח תמונה"
      description="הגדר איך הסוכן רואה ומעבד תמונות. זה קובע את איכות הניתוח והעלות."
      stepIcon={<Camera className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <motion.div
          className="flex items-center justify-center py-4"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Eye className="w-8 h-8 text-neutral-300" strokeWidth={1} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <FieldHint
            label="שיטת ניתוח"
            hint="מגדיר איך הסוכן מסתכל על תמונות. למשל: 'סריקת איומים שיטתית מלמעלה למטה' או 'זיהוי חריגות'."
            required
            impact={["דיוק", "התנהגות"]}
          >
            <Input
              value={data.version.imagePolicy.analysisMethod}
              onChange={(e) => update({ analysisMethod: e.target.value })}
              className={INPUT_CLS}
              placeholder="סריקת איומים שיטתית"
            />
          </FieldHint>

          <FieldHint
            label="מדיניות דחיסה"
            hint="Auto = המערכת מכווצת תמונות לפני שליחה (חוסך tokens ועלות). Manual = אתה שולט. None = תמונה מלאה (יקר יותר)."
            impact={["עלות"]}
          >
            <Select
              value={data.version.imagePolicy.compressionPolicy}
              onValueChange={(v) =>
                update({ compressionPolicy: v as AgentImagePolicy["compressionPolicy"] })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">אוטומטי</SelectItem>
                <SelectItem value="manual">ידני</SelectItem>
                <SelectItem value="none">ללא</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>

          <FieldHint
            label="מדיניות שמירה"
            hint="Full = שומר תמונות + מטאדאטה (דורש אחסון). Metadata = רק נתונים על התמונה. None = לא שומר כלום."
            impact={["אבטחה", "זיכרון"]}
          >
            <Select
              value={data.version.imagePolicy.savePolicy}
              onValueChange={(v) =>
                update({ savePolicy: v as AgentImagePolicy["savePolicy"] })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full">מלא</SelectItem>
                <SelectItem value="metadata_only">מטא-דאטה בלבד</SelectItem>
                <SelectItem value="none">ללא</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>

          <FieldHint
            label="קלטים נתמכים"
            hint="בחר אילו סוגי קלט הסוכן מקבל. מצלמה = צילום פריים חי. העלאה = קובץ מהמכשיר. טקסט = ללא תמונה."
            impact={["התנהגות"]}
          >
            <div className="flex flex-wrap gap-4 pt-1">
              {SUPPORTED_INPUT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={data.version.imagePolicy.supportedInputs.includes(opt.value)}
                    onChange={() => toggleInput(opt.value)}
                    className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
                  />
                  <span className="text-xs text-neutral-700">{opt.label}</span>
                </label>
              ))}
            </div>
          </FieldHint>
        </div>
      </div>
    </WizardStepLayout>
  );
}
