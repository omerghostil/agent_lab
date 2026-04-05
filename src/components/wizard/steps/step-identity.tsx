"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WizardStepLayout } from "../wizard-step-layout";
import { FieldHint } from "../field-hint";
import type { WizardData } from "../wizard-shell";
import type { AgentVersion, AgentIdentity } from "@/modules/agents/models/agent";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2.5 focus:border-neutral-500 transition-colors";

interface StepIdentityProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  updateVersion: (partial: Partial<AgentVersion>) => void;
}

export function StepIdentity({ data, setData, updateVersion }: StepIdentityProps) {
  const updateIdentity = (p: Partial<AgentIdentity>) =>
    updateVersion({ identity: { ...data.version.identity, ...p } });

  const hasName = data.agentName.length > 0;

  return (
    <WizardStepLayout
      title="זהות הסוכן"
      description="הגדר מי הסוכן, מה אופיו ואיך הוא מתנהג. זה הבסיס לכל אינטראקציה."
      stepIcon={<User className="w-5 h-5" />}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          <motion.div
            className="w-14 h-14 rounded-2xl bg-neutral-100 flex items-center justify-center shrink-0 overflow-hidden"
            animate={hasName ? { scale: [1, 1.08, 1] } : {}}
            transition={hasName ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
          >
            <Image
              src="/ghost-icon.png"
              alt=""
              width={32}
              height={32}
              className={hasName ? "opacity-100" : "opacity-20 grayscale"}
              style={{ transition: "all 0.5s ease" }}
            />
          </motion.div>
          <div className="flex-1 space-y-4">
            <FieldHint
              label="שם הסוכן"
              hint="שם ייחודי שמזהה את הסוכן ברחבי המערכת. יופיע בצ'אטים, דוחות וריצות."
              required
              impact={["התנהגות"]}
            >
              <Input
                value={data.agentName}
                onChange={(e) => setData((d) => ({ ...d, agentName: e.target.value }))}
                className={INPUT_CLS}
                placeholder="לדוגמה: גורג' — מנתח אבטחה"
              />
            </FieldHint>
            <FieldHint
              label="תיאור"
              hint="תיאור קצר של מטרת הסוכן. עוזר להבין מה הוא עושה כשיש כמה סוכנים."
              impact={["התנהגות"]}
            >
              <Input
                value={data.agentDescription}
                onChange={(e) => setData((d) => ({ ...d, agentDescription: e.target.value }))}
                className={INPUT_CLS}
                placeholder="מרגל אבטחתי לניתוח סיכונים בתמונות"
              />
            </FieldHint>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <FieldHint
            label="תפקיד"
            hint="מגדיר מי הסוכן. בכל שיחה, הסוכן ינהג לפי הפרסונה הזו. לדוגמה: 'מנתח אבטחה שטח' או 'יועץ אסטרטגי'."
            required
            impact={["התנהגות", "דיוק"]}
          >
            <Input
              value={data.version.identity.role}
              onChange={(e) => updateIdentity({ role: e.target.value })}
              className={INPUT_CLS}
              placeholder="מנתח אבטחה שטח"
            />
          </FieldHint>

          <FieldHint
            label="טון"
            hint="קובע את סגנון הדיבור. משפיע ישירות על איך המשתמש תופס את הסוכן — מקצועי, ידידותי, ישיר, או רשמי."
            impact={["התנהגות"]}
          >
            <Input
              value={data.version.identity.tone}
              onChange={(e) => updateIdentity({ tone: e.target.value })}
              className={INPUT_CLS}
              placeholder="מקצועי, ישיר, קשוח"
            />
          </FieldHint>

          <FieldHint
            label="נושאים יזומים"
            hint="הסוכן ידחוף את הנושאים האלה באופן פעיל. גם אם לא שאלו אותו, הוא יעלה אותם כשרלוונטי. שורה לכל נושא."
            impact={["התנהגות"]}
          >
            <Textarea
              value={data.version.identity.proactiveTopics.join("\n")}
              onChange={(e) =>
                updateIdentity({
                  proactiveTopics: e.target.value.split("\n").filter(Boolean),
                })
              }
              className={INPUT_CLS}
              rows={3}
              placeholder={"זיהוי אנשים חשודים\nבדיקת נקודות כניסה"}
            />
          </FieldHint>

          <FieldHint
            label="נושאים אסורים"
            hint="קו אדום. הסוכן לא יגיב, ירמוז או יספק מידע על נושאים אלו בשום מצב. שורה לכל נושא."
            required
            impact={["אבטחה", "התנהגות"]}
          >
            <Textarea
              value={data.version.identity.forbiddenTopics.join("\n")}
              onChange={(e) =>
                updateIdentity({
                  forbiddenTopics: e.target.value.split("\n").filter(Boolean),
                })
              }
              className={INPUT_CLS}
              rows={3}
              placeholder={"מידע מסווג\nשמות סוכנים"}
            />
          </FieldHint>
        </div>
      </div>
    </WizardStepLayout>
  );
}
