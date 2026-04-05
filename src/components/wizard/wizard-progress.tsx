"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  User,
  BookOpen,
  Camera,
  MessageSquare,
  Brain,
  Cpu,
  Shield,
  Radio,
  Check,
} from "lucide-react";

export interface WizardStep {
  id: string;
  label: string;
  icon: React.ElementType;
}

export const WIZARD_STEPS: WizardStep[] = [
  { id: "identity", label: "זהות", icon: User },
  { id: "knowledge", label: "ידע", icon: BookOpen },
  { id: "image", label: "תמונה", icon: Camera },
  { id: "response", label: "תשובה", icon: MessageSquare },
  { id: "memory", label: "זיכרון", icon: Brain },
  { id: "model", label: "מודל", icon: Cpu },
  { id: "security", label: "אבטחה", icon: Shield },
  { id: "channel", label: "ערוץ", icon: Radio },
];

interface WizardProgressProps {
  currentStep: number;
  visitedSteps: Set<number>;
  onStepClick: (step: number) => void;
}

export function WizardProgress({
  currentStep,
  visitedSteps,
  onStepClick,
}: WizardProgressProps) {
  return (
    <div className="relative flex items-center justify-between w-full max-w-2xl mx-auto px-2">
      <div className="absolute top-1/2 right-6 left-6 h-px bg-neutral-200 -translate-y-1/2" />
      <motion.div
        className="absolute top-1/2 right-6 h-px bg-neutral-950 -translate-y-1/2 origin-right"
        style={{ left: "24px" }}
        animate={{
          scaleX: currentStep / (WIZARD_STEPS.length - 1),
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />

      {WIZARD_STEPS.map((step, i) => {
        const isActive = i === currentStep;
        const isCompleted = i < currentStep;
        const isVisited = visitedSteps.has(i);
        const Icon = step.icon;

        return (
          <button
            key={step.id}
            onClick={() => isVisited && onStepClick(i)}
            disabled={!isVisited}
            className={cn(
              "relative z-10 flex flex-col items-center gap-1.5 group",
              isVisited ? "cursor-pointer" : "cursor-default"
            )}
          >
            <motion.div
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors",
                isActive
                  ? "bg-neutral-950 border-neutral-950 text-white"
                  : isCompleted
                  ? "bg-neutral-950 border-neutral-950 text-white"
                  : "bg-white border-neutral-200 text-neutral-400"
              )}
              animate={isActive ? { scale: [1, 1.1, 1] } : {}}
              transition={
                isActive
                  ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  : {}
              }
            >
              {isCompleted ? (
                <Check className="w-4 h-4" />
              ) : isActive ? (
                <Image
                  src="/ghost-icon.png"
                  alt=""
                  width={18}
                  height={18}
                  className="rounded-sm invert"
                />
              ) : (
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </motion.div>
            <span
              className={cn(
                "text-[10px] font-bold tracking-wide transition-colors hidden sm:block",
                isActive
                  ? "text-neutral-950"
                  : isCompleted
                  ? "text-neutral-700"
                  : "text-neutral-400"
              )}
            >
              {step.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
