"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  User,
  BookOpen,
  Camera,
  MessageSquare,
  Brain,
  Cpu,
  Shield,
  Radio,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WizardData } from "./wizard-shell";

interface WizardSummaryProps {
  data: WizardData;
  onSave: () => void;
  isSaving: boolean;
}

interface SummaryCardProps {
  icon: React.ElementType;
  title: string;
  items: { label: string; value: string }[];
  index: number;
}

function SummaryCard({ icon: Icon, title, items, index }: SummaryCardProps) {
  return (
    <motion.div
      className="border border-neutral-200 rounded-xl p-4 bg-white hover:border-neutral-300 transition-colors"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center">
          <Icon className="w-3.5 h-3.5 text-neutral-600" />
        </div>
        <span className="text-xs font-bold text-neutral-800">{title}</span>
      </div>
      <div className="space-y-1.5">
        {items.map((item) => (
          <div key={item.label} className="flex items-baseline gap-2">
            <span className="text-[10px] text-neutral-400 shrink-0">{item.label}:</span>
            <span className="text-[11px] text-neutral-700 truncate">{item.value || "—"}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const TEMPLATE_LABELS: Record<string, string> = {
  free: "חופשי",
  json: "JSON",
  bullet_summary: "נקודות",
  alert_format: "התראה",
};

const CONF_LABELS: Record<string, string> = {
  open: "פתוח",
  restricted: "מוגבל",
  classified: "מסווג",
};

export function WizardSummary({ data, onSave, isSaving }: WizardSummaryProps) {
  const v = data.version;
  const cards: Omit<SummaryCardProps, "index">[] = [
    {
      icon: User,
      title: "זהות",
      items: [
        { label: "שם", value: data.agentName },
        { label: "תפקיד", value: v.identity.role },
        { label: "טון", value: v.identity.tone },
      ],
    },
    {
      icon: BookOpen,
      title: "ידע",
      items: [
        {
          label: "רקע",
          value: v.knowledge.backgroundContext
            ? `${v.knowledge.backgroundContext.slice(0, 60)}...`
            : "",
        },
      ],
    },
    {
      icon: Camera,
      title: "תמונה",
      items: [
        { label: "ניתוח", value: v.imagePolicy.analysisMethod },
        { label: "דחיסה", value: v.imagePolicy.compressionPolicy },
        { label: "קלטים", value: v.imagePolicy.supportedInputs.join(", ") },
      ],
    },
    {
      icon: MessageSquare,
      title: "תשובה",
      items: [
        { label: "תבנית", value: TEMPLATE_LABELS[v.responseFormat.template] ?? "" },
        { label: "טמפרטורה", value: String(v.responseFormat.temperature) },
        { label: "מקס טוקנים", value: String(v.responseFormat.maxOutputTokens) },
      ],
    },
    {
      icon: Brain,
      title: "זיכרון",
      items: [
        { label: "שמירה אוטו'", value: v.memoryPolicy.autoSave ? "כן" : "לא" },
        { label: "סף סיכום", value: String(v.memoryPolicy.summarizeThreshold) },
      ],
    },
    {
      icon: Cpu,
      title: "מודל",
      items: [
        { label: "ספק", value: v.modelConfig.provider },
        { label: "מודל", value: v.modelConfig.model },
        { label: "תקציב", value: `$${v.modelConfig.monthlyBudgetUsd}/חודש` },
      ],
    },
    {
      icon: Shield,
      title: "אבטחה",
      items: [
        {
          label: "סודיות",
          value: CONF_LABELS[v.securityPolicy.confidentialityLevel] ?? "",
        },
        { label: "צנזור", value: v.securityPolicy.redactLogs ? "מופעל" : "כבוי" },
      ],
    },
    {
      icon: Radio,
      title: "ערוץ",
      items: [
        { label: "שם", value: data.channel.name || "ערוץ ראשי" },
        { label: "ספק", value: data.channel.provider || "openai" },
        { label: "מודל", value: data.channel.model || "gpt-4o" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-3">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="flex justify-center"
        >
          <Image
            src="/ghost-icon.png"
            alt="Ghost"
            width={48}
            height={48}
            className="rounded-2xl"
          />
        </motion.div>
        <h2 className="text-xl font-bold tracking-tight">
          הסוכן <span className="text-neutral-500">{data.agentName || "ללא שם"}</span> מוכן
        </h2>
        <p className="text-sm text-neutral-500">בדוק את ההגדרות ולחץ על &quot;צור סוכן&quot;</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <SummaryCard key={card.title} {...card} index={i} />
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <Button
          onClick={onSave}
          disabled={isSaving}
          className="rounded-full px-10 h-12 text-sm font-bold gap-2"
          size="lg"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              יוצר סוכן...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              צור סוכן
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
