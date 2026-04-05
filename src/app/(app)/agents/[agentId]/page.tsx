"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, Save, FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getItem, upsertItem, STORAGE_KEYS } from "@/lib/storage";
import type { Agent, AgentVersion } from "@/modules/agents/models/agent";
import { AgentForm } from "@/components/agents/agent-form";

export default function AgentEditPage() {
  const { agentId } = useParams<{ agentId: string }>();
  const router = useRouter();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [version, setVersion] = useState<AgentVersion | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const a = getItem<Agent>(STORAGE_KEYS.AGENTS, agentId);
    if (!a) {
      router.replace("/agents");
      return;
    }
    setAgent(a);
    const v = getItem<AgentVersion>(STORAGE_KEYS.AGENT_VERSIONS, a.currentVersionId);
    if (v) setVersion(v);
  }, [agentId, router]);

  const handleSave = (isDraft: boolean) => {
    if (!agent || !version) return;
    setIsSaving(true);

    const now = new Date().toISOString();
    const updatedAgent: Agent = { ...agent, updatedAt: now };
    const updatedVersion: AgentVersion = { ...version, isDraft };

    upsertItem(STORAGE_KEYS.AGENTS, updatedAgent);
    upsertItem(STORAGE_KEYS.AGENT_VERSIONS, updatedVersion);

    setAgent(updatedAgent);
    setVersion(updatedVersion);

    setTimeout(() => setIsSaving(false), 600);
  };

  const updateAgentField = (patch: Partial<Agent>) => {
    if (!agent) return;
    setAgent({ ...agent, ...patch });
  };

  if (!agent || !version) {
    return (
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm text-neutral-500">טוען...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* --- ניווט וכותרת --- */}
        <div className="mb-8">
          <Link
            href="/agents"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 transition-colors mb-4"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            חזרה לרשימת סוכנים
          </Link>

          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="space-y-3 flex-1 max-w-lg">
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-600">שם הסוכן</Label>
                <Input
                  value={agent.name}
                  onChange={(e) => updateAgentField({ name: e.target.value })}
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-sm font-bold h-auto py-2.5 focus:border-neutral-500 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-600">תיאור</Label>
                <Input
                  value={agent.description}
                  onChange={(e) => updateAgentField({ description: e.target.value })}
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs h-auto py-2 focus:border-neutral-500 transition-colors"
                  placeholder="תיאור קצר של תפקיד הסוכן"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-6">
              <Button
                onClick={() => handleSave(true)}
                variant="outline"
                disabled={isSaving}
                className="rounded-full text-xs border-neutral-300 text-neutral-600 hover:bg-neutral-50 h-12 px-7 font-bold"
              >
                <FileText className="w-4 h-4" />
                שמור כטיוטה
              </Button>
              <Button
                onClick={() => handleSave(false)}
                disabled={isSaving}
                className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "שומר..." : "שמור"}
              </Button>
            </div>
          </div>
        </div>

        {/* --- טופס סוכן --- */}
        <AgentForm
          agentId={agentId}
          version={version}
          onChange={setVersion}
        />
      </div>
    </section>
  );
}
