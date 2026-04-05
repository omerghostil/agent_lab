"use client";

import { motion } from "framer-motion";
import { Radio, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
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
import type { WizardData } from "../wizard-shell";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepChannelProps {
  data: WizardData;
  updateChannel: (partial: Partial<ChannelConfig>) => void;
}

export function StepChannel({ data, updateChannel }: StepChannelProps) {
  const [showApiKey, setShowApiKey] = useState(false);
  const [showAdminKey, setShowAdminKey] = useState(false);

  return (
    <WizardStepLayout
      title="ערוץ ראשון"
      description="כל סוכן צריך לפחות ערוץ תקשורת אחד. ערוץ = ספק + מודל + מפתחות. אפשר להוסיף עוד אחר כך."
      stepIcon={<Radio className="w-5 h-5" />}
    >
      <div className="space-y-6">
        <motion.div
          className="bg-neutral-950 rounded-xl p-4 border border-neutral-800"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">
              {data.channel.name || "ערוץ חדש"}
            </span>
          </div>
          <div className="text-[10px] text-neutral-500">
            {data.channel.provider || "openai"} / {data.channel.model || "gpt-4o"}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <FieldHint
            label="שם הערוץ"
            hint="שם ברור שמזהה את הערוץ. למשל: 'ערוץ אבטחה ראשי' או 'בדיקת GPT-4o'."
            required
            impact={["התנהגות"]}
          >
            <Input
              value={data.channel.name || ""}
              onChange={(e) => updateChannel({ name: e.target.value })}
              className={INPUT_CLS}
              placeholder="ערוץ ראשי"
            />
          </FieldHint>

          <FieldHint
            label="מטרה"
            hint="תיאור קצר של מטרת הערוץ — לניתוח, בדיקה, פרודקשן, וכו'."
            impact={["התנהגות"]}
          >
            <Input
              value={data.channel.purpose || ""}
              onChange={(e) => updateChannel({ purpose: e.target.value })}
              className={INPUT_CLS}
              placeholder="ערוץ ברירת מחדל לניסויים"
            />
          </FieldHint>

          <FieldHint
            label="ספק"
            hint="הספק שדרכו הערוץ שולח בקשות. ניתן לשנות אחר כך."
            required
            impact={["עלות", "דיוק"]}
          >
            <Select
              value={data.channel.provider || "openai"}
              onValueChange={(v) =>
                updateChannel({ provider: v as ChannelConfig["provider"] })
              }
            >
              <SelectTrigger className={INPUT_CLS}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="gemini">Gemini</SelectItem>
              </SelectContent>
            </Select>
          </FieldHint>

          <FieldHint
            label="מודל"
            hint="המודל הספציפי שהערוץ ישתמש בו. gpt-4o = חזק ויקר. gpt-4o-mini = מהיר וזול."
            required
            impact={["עלות", "דיוק"]}
          >
            <Input
              value={data.channel.model || ""}
              onChange={(e) => updateChannel({ model: e.target.value })}
              className={INPUT_CLS}
              placeholder="gpt-4o"
            />
          </FieldHint>

          <FieldHint
            label="מפתח API"
            hint="המפתח שדרכו הסוכן שולח בקשות. נשמר רק בדפדפן שלך, לא נשלח לשרת שלנו. ניתן להוסיף גם אחר כך."
            impact={["אבטחה"]}
          >
            <div className="relative">
              <Input
                type={showApiKey ? "text" : "password"}
                value={data.channel.userApiKey || ""}
                onChange={(e) => updateChannel({ userApiKey: e.target.value })}
                className={INPUT_CLS + " pl-9"}
                placeholder="sk-..."
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                {showApiKey ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </FieldHint>

          <FieldHint
            label="מפתח Admin"
            hint="מפתח נפרד לצפייה ב-usage/billing. לא חובה — רק אם רוצים לסנכרן נתוני עלות מהספק."
            impact={["עלות"]}
          >
            <div className="relative">
              <Input
                type={showAdminKey ? "text" : "password"}
                value={data.channel.adminApiKey || ""}
                onChange={(e) => updateChannel({ adminApiKey: e.target.value })}
                className={INPUT_CLS + " pl-9"}
                placeholder="sk-admin-..."
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowAdminKey(!showAdminKey)}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                {showAdminKey ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </FieldHint>
        </div>

        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4 space-y-2">
          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
            למה ערוץ?
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">
            כל סוכן יכול לדבר דרך כמה ערוצים. כל ערוץ = ספק שונה, מפתח שונה, מודל
            שונה. זה מאפשר לנסות את אותו סוכן עם הגדרות שונות ולהשוות תוצאות
            ועלויות.
          </p>
        </div>
      </div>
    </WizardStepLayout>
  );
}
