"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WizardProgress, WIZARD_STEPS } from "./wizard-progress";
import { StepIdentity } from "./steps/step-identity";
import { StepKnowledge } from "./steps/step-knowledge";
import { StepImagePolicy } from "./steps/step-image-policy";
import { StepResponse } from "./steps/step-response";
import { StepMemory } from "./steps/step-memory";
import { StepModel } from "./steps/step-model";
import { StepSecurity } from "./steps/step-security";
import { StepChannel } from "./steps/step-channel";
import { WizardSummary } from "./wizard-summary";
import type { AgentVersion } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import { upsertItem, STORAGE_KEYS } from "@/lib/storage";
import type { Agent } from "@/modules/agents/models/agent";

export interface WizardData {
  agentName: string;
  agentDescription: string;
  version: AgentVersion;
  channel: Partial<ChannelConfig>;
}

function createDefaultWizardData(): WizardData {
  const agentId = crypto.randomUUID();
  const versionId = crypto.randomUUID();
  return {
    agentName: "",
    agentDescription: "",
    version: {
      id: versionId,
      agentId,
      versionNumber: 1,
      isDraft: true,
      identity: { role: "", tone: "", proactiveTopics: [], forbiddenTopics: [] },
      knowledge: { backgroundContext: "", allowedDisclosures: "" },
      imagePolicy: {
        analysisMethod: "",
        compressionPolicy: "auto",
        supportedInputs: ["camera", "upload"],
        savePolicy: "metadata_only",
      },
      responseFormat: {
        template: "free",
        maxOutputTokens: 2048,
        temperature: 0.4,
        minConfidence: 0.7,
        followUpPolicy: "ask_when_uncertain",
      },
      memoryPolicy: { autoSave: true, summarizeThreshold: 20, memoryOnlyMode: false },
      modelConfig: {
        provider: "openai",
        model: "gpt-4o",
        timeoutMs: 60000,
        runBudgetUsd: 0.5,
        monthlyBudgetUsd: 50,
      },
      advisorConfig: { enabled: false, advisorPrompt: "" },
      securityPolicy: {
        confidentialityLevel: "restricted",
        redactLogs: true,
        maxInfoBoundary: "",
      },
      scoringRubric: { accuracy: 5, usefulness: 5, operationalSensitivity: 5, conciseness: 5 },
      createdAt: new Date().toISOString(),
    },
    channel: {
      name: "",
      purpose: "",
      provider: "openai",
      model: "gpt-4o",
      userApiKey: "",
      adminApiKey: "",
      overrides: {},
    },
  };
}

const TOTAL_STEPS = WIZARD_STEPS.length;

export function WizardShell() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [visitedSteps, setVisitedSteps] = useState<Set<number>>(new Set([0]));
  const [data, setData] = useState<WizardData>(createDefaultWizardData);
  const [showSummary, setShowSummary] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const goTo = useCallback(
    (step: number, dir?: "next" | "prev") => {
      setDirection(dir ?? (step > currentStep ? "next" : "prev"));
      setCurrentStep(step);
      setVisitedSteps((prev) => new Set([...prev, step]));
    },
    [currentStep]
  );

  const next = () => {
    if (currentStep === TOTAL_STEPS - 1) {
      setShowSummary(true);
      return;
    }
    goTo(currentStep + 1, "next");
  };

  const prev = () => {
    if (showSummary) {
      setShowSummary(false);
      return;
    }
    if (currentStep > 0) goTo(currentStep - 1, "prev");
  };

  const updateVersion = (partial: Partial<AgentVersion>) => {
    setData((d) => ({ ...d, version: { ...d.version, ...partial } }));
  };

  const updateChannel = (partial: Partial<ChannelConfig>) => {
    setData((d) => ({ ...d, channel: { ...d.channel, ...partial } }));
  };

  const save = async () => {
    setIsSaving(true);

    const now = new Date().toISOString();
    const agent: Agent = {
      id: data.version.agentId,
      name: data.agentName,
      description: data.agentDescription,
      currentVersionId: data.version.id,
      createdAt: now,
      updatedAt: now,
      isArchived: false,
    };

    const version: AgentVersion = {
      ...data.version,
      isDraft: false,
      createdAt: now,
    };

    const channel: ChannelConfig = {
      id: crypto.randomUUID(),
      agentId: agent.id,
      agentVersionId: version.id,
      name: data.channel.name || "ערוץ ראשי",
      purpose: data.channel.purpose || "ערוץ ברירת מחדל",
      isActive: true,
      provider: data.channel.provider || "openai",
      model: data.channel.model || "gpt-4o",
      userApiKey: data.channel.userApiKey || "",
      adminApiKey: data.channel.adminApiKey || "",
      overrides: data.channel.overrides || {},
      createdAt: now,
      updatedAt: now,
    };

    upsertItem(STORAGE_KEYS.AGENTS, agent);
    upsertItem(STORAGE_KEYS.AGENT_VERSIONS, version);
    upsertItem(STORAGE_KEYS.CHANNELS, channel);

    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    router.push(`/agents/${agent.id}`);
  };

  const slideVariants = {
    enter: (d: "next" | "prev") => ({
      x: d === "next" ? -60 : 60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (d: "next" | "prev") => ({
      x: d === "next" ? 60 : -60,
      opacity: 0,
    }),
  };

  const renderStep = () => {
    if (showSummary) {
      return <WizardSummary data={data} onSave={save} isSaving={isSaving} />;
    }
    const props = { data, setData, updateVersion };
    switch (currentStep) {
      case 0:
        return <StepIdentity {...props} />;
      case 1:
        return <StepKnowledge {...props} />;
      case 2:
        return <StepImagePolicy {...props} />;
      case 3:
        return <StepResponse {...props} />;
      case 4:
        return <StepMemory {...props} />;
      case 5:
        return <StepModel {...props} />;
      case 6:
        return <StepSecurity {...props} />;
      case 7:
        return <StepChannel data={data} updateChannel={updateChannel} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 dot-grid-dark relative flex flex-col">
      <div className="py-6 px-4">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Image
            src="/ghost-icon.png"
            alt="Ghost"
            width={28}
            height={28}
            className="rounded-md invert"
          />
          <h1 className="text-white text-sm font-bold tracking-[0.15em] uppercase">
            אשף יצירת סוכן
          </h1>
        </div>
        {!showSummary && (
          <WizardProgress
            currentStep={currentStep}
            visitedSteps={visitedSteps}
            onStepClick={(s) => goTo(s)}
          />
        )}
      </div>

      <div className="flex-1 flex items-start justify-center px-4 pb-8">
        <motion.div
          className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl p-6 sm:p-10 relative overflow-hidden"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={showSummary ? "summary" : currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          {!showSummary && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-100">
              <Button
                variant="outline"
                onClick={prev}
                disabled={currentStep === 0}
                className="rounded-full px-6 gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                הקודם
              </Button>
              <span className="text-xs text-neutral-400 font-mono">
                {currentStep + 1} / {TOTAL_STEPS}
              </span>
              <Button onClick={next} className="rounded-full px-6 gap-2">
                {currentStep === TOTAL_STEPS - 1 ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    סיכום
                  </>
                ) : (
                  <>
                    הבא
                    <ArrowLeft className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
