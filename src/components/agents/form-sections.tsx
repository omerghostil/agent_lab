"use client";

import type {
  AgentVersion,
  AgentIdentity,
  AgentKnowledge,
  AgentImagePolicy,
  AgentResponseFormat,
  AgentMemoryPolicy,
  AgentModelConfig,
  AgentSecurityPolicy,
} from "@/modules/agents/models/agent";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const INPUT_CLS =
  "bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2 focus:border-neutral-500 transition-colors";

interface SectionProps {
  version: AgentVersion;
  onChange: (version: AgentVersion) => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-neutral-600">{label}</Label>
      {children}
    </div>
  );
}

const SUPPORTED_INPUT_OPTIONS = [
  { value: "camera" as const, label: "מצלמה" },
  { value: "upload" as const, label: "העלאת קובץ" },
  { value: "text_only" as const, label: "טקסט בלבד" },
];

/* ───── זהות ───── */
export function IdentitySection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentIdentity>) =>
    onChange({ ...version, identity: { ...version.identity, ...p } });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <Field label="תפקיד">
        <Input value={version.identity.role} onChange={(e) => update({ role: e.target.value })} className={INPUT_CLS} placeholder="מנתח שטח" />
      </Field>
      <Field label="טון">
        <Input value={version.identity.tone} onChange={(e) => update({ tone: e.target.value })} className={INPUT_CLS} placeholder="מקצועי, ישיר" />
      </Field>
      <Field label="נושאים יזומים (שורה לנושא)">
        <Textarea
          value={version.identity.proactiveTopics.join("\n")}
          onChange={(e) => update({ proactiveTopics: e.target.value.split("\n").filter(Boolean) })}
          className={INPUT_CLS}
          rows={3}
        />
      </Field>
      <Field label="נושאים אסורים (שורה לנושא)">
        <Textarea
          value={version.identity.forbiddenTopics.join("\n")}
          onChange={(e) => update({ forbiddenTopics: e.target.value.split("\n").filter(Boolean) })}
          className={INPUT_CLS}
          rows={3}
        />
      </Field>
    </div>
  );
}

/* ───── ידע ───── */
export function KnowledgeSection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentKnowledge>) =>
    onChange({ ...version, knowledge: { ...version.knowledge, ...p } });

  return (
    <div className="space-y-5 pt-6">
      <Field label="הקשר רקע">
        <Textarea value={version.knowledge.backgroundContext} onChange={(e) => update({ backgroundContext: e.target.value })} className={INPUT_CLS} rows={5} />
      </Field>
      <Field label="חשיפות מותרות">
        <Textarea value={version.knowledge.allowedDisclosures} onChange={(e) => update({ allowedDisclosures: e.target.value })} className={INPUT_CLS} rows={4} />
      </Field>
    </div>
  );
}

/* ───── תמונה ───── */
export function ImageSection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentImagePolicy>) =>
    onChange({ ...version, imagePolicy: { ...version.imagePolicy, ...p } });

  const toggleInput = (val: "camera" | "upload" | "text_only") => {
    const curr = version.imagePolicy.supportedInputs;
    update({ supportedInputs: curr.includes(val) ? curr.filter((v) => v !== val) : [...curr, val] });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <Field label="שיטת ניתוח">
        <Input value={version.imagePolicy.analysisMethod} onChange={(e) => update({ analysisMethod: e.target.value })} className={INPUT_CLS} />
      </Field>
      <Field label="מדיניות דחיסה">
        <Select value={version.imagePolicy.compressionPolicy} onValueChange={(v) => update({ compressionPolicy: v as AgentImagePolicy["compressionPolicy"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">אוטומטי</SelectItem>
            <SelectItem value="manual">ידני</SelectItem>
            <SelectItem value="none">ללא</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="מדיניות שמירה">
        <Select value={version.imagePolicy.savePolicy} onValueChange={(v) => update({ savePolicy: v as AgentImagePolicy["savePolicy"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="full">מלא</SelectItem>
            <SelectItem value="metadata_only">מטא-דאטה בלבד</SelectItem>
            <SelectItem value="none">ללא</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="קלטים נתמכים">
        <div className="flex flex-wrap gap-4 pt-1">
          {SUPPORTED_INPUT_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={version.imagePolicy.supportedInputs.includes(opt.value)}
                onChange={() => toggleInput(opt.value)}
                className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
              />
              <span className="text-xs text-neutral-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </Field>
    </div>
  );
}

/* ───── תשובה ───── */
export function ResponseSection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentResponseFormat>) =>
    onChange({ ...version, responseFormat: { ...version.responseFormat, ...p } });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <Field label="תבנית תשובה">
        <Select value={version.responseFormat.template} onValueChange={(v) => update({ template: v as AgentResponseFormat["template"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="free">חופשי</SelectItem>
            <SelectItem value="json">JSON</SelectItem>
            <SelectItem value="bullet_summary">נקודות</SelectItem>
            <SelectItem value="alert_format">התראה</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="מקסימום טוקנים">
        <Input type="number" value={version.responseFormat.maxOutputTokens} onChange={(e) => update({ maxOutputTokens: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
      <Field label="טמפרטורה">
        <Input type="number" step="0.1" min="0" max="2" value={version.responseFormat.temperature} onChange={(e) => update({ temperature: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
      <Field label="סף ביטחון מינימלי">
        <Input type="number" step="0.1" min="0" max="1" value={version.responseFormat.minConfidence} onChange={(e) => update({ minConfidence: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
      <Field label="מדיניות שאלות המשך">
        <Select value={version.responseFormat.followUpPolicy} onValueChange={(v) => update({ followUpPolicy: v as AgentResponseFormat["followUpPolicy"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="always_ask">תמיד שאל</SelectItem>
            <SelectItem value="ask_when_uncertain">שאל כשלא בטוח</SelectItem>
            <SelectItem value="never_ask">לעולם אל תשאל</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}

/* ───── זיכרון ───── */
export function MemorySection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentMemoryPolicy>) =>
    onChange({ ...version, memoryPolicy: { ...version.memoryPolicy, ...p } });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <div className="space-y-4">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" checked={version.memoryPolicy.autoSave} onChange={(e) => update({ autoSave: e.target.checked })} className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer" />
          <span className="text-sm text-neutral-700">שמירה אוטומטית</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" checked={version.memoryPolicy.memoryOnlyMode} onChange={(e) => update({ memoryOnlyMode: e.target.checked })} className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer" />
          <span className="text-sm text-neutral-700">מצב זיכרון בלבד</span>
        </label>
      </div>
      <Field label="סף סיכום (מספר הודעות)">
        <Input type="number" value={version.memoryPolicy.summarizeThreshold} onChange={(e) => update({ summarizeThreshold: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
    </div>
  );
}

/* ───── מודל ───── */
export function ModelSection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentModelConfig>) =>
    onChange({ ...version, modelConfig: { ...version.modelConfig, ...p } });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <Field label="ספק ראשי">
        <Select value={version.modelConfig.provider} onValueChange={(v) => update({ provider: v as AgentModelConfig["provider"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="openai">OpenAI</SelectItem>
            <SelectItem value="gemini">Gemini</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="מודל ראשי">
        <Input value={version.modelConfig.model} onChange={(e) => update({ model: e.target.value })} className={INPUT_CLS} placeholder="gpt-4o" />
      </Field>
      <Field label="ספק גיבוי">
        <Select value={version.modelConfig.fallbackProvider ?? "__none__"} onValueChange={(v) => update({ fallbackProvider: v === "__none__" ? undefined : (v as AgentModelConfig["provider"]) })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="__none__">ללא</SelectItem>
            <SelectItem value="openai">OpenAI</SelectItem>
            <SelectItem value="gemini">Gemini</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="מודל גיבוי">
        <Input value={version.modelConfig.fallbackModel ?? ""} onChange={(e) => update({ fallbackModel: e.target.value || undefined })} className={INPUT_CLS} />
      </Field>
      <Field label="Timeout (ms)">
        <Input type="number" value={version.modelConfig.timeoutMs} onChange={(e) => update({ timeoutMs: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
      <Field label="תקציב ריצה ($)">
        <Input type="number" step="0.1" value={version.modelConfig.runBudgetUsd} onChange={(e) => update({ runBudgetUsd: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
      <Field label="תקציב חודשי ($)">
        <Input type="number" value={version.modelConfig.monthlyBudgetUsd} onChange={(e) => update({ monthlyBudgetUsd: Number(e.target.value) })} className={INPUT_CLS} />
      </Field>
    </div>
  );
}

/* ───── אבטחה ───── */
export function SecuritySection({ version, onChange }: SectionProps) {
  const update = (p: Partial<AgentSecurityPolicy>) =>
    onChange({ ...version, securityPolicy: { ...version.securityPolicy, ...p } });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 pt-6">
      <Field label="רמת סודיות">
        <Select value={version.securityPolicy.confidentialityLevel} onValueChange={(v) => update({ confidentialityLevel: v as AgentSecurityPolicy["confidentialityLevel"] })}>
          <SelectTrigger className={INPUT_CLS}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="open">פתוח</SelectItem>
            <SelectItem value="restricted">מוגבל</SelectItem>
            <SelectItem value="classified">מסווג</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <div className="flex items-end pb-1">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" checked={version.securityPolicy.redactLogs} onChange={(e) => update({ redactLogs: e.target.checked })} className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer" />
          <span className="text-sm text-neutral-700">צנזור לוגים</span>
        </label>
      </div>
      <Field label="גבול מידע מקסימלי">
        <Textarea value={version.securityPolicy.maxInfoBoundary} onChange={(e) => update({ maxInfoBoundary: e.target.value })} className={INPUT_CLS} rows={3} />
      </Field>
    </div>
  );
}
