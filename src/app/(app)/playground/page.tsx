"use client";

import { useState, useEffect } from "react";
import { FlaskConical, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { AgentSelector } from "@/components/playground/agent-selector";
import { ChannelSelector } from "@/components/playground/channel-selector";
import { ChatPanel } from "@/components/playground/chat-panel";
import { RunMetadata } from "@/components/playground/run-metadata";
import { saveMemoryFromRun } from "@/modules/memory/services/memory-writer";
import { getItem, upsertItem, STORAGE_KEYS } from "@/lib/storage";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

export default function PlaygroundPage() {
  const [agentId, setAgentId] = useState("");
  const [channelId, setChannelId] = useState("");
  const [lastRun, setLastRun] = useState<ExperimentRun | null>(null);
  const [missingKey, setMissingKey] = useState(false);

  useEffect(() => {
    if (!channelId) {
      setMissingKey(false);
      return;
    }
    const ch = getItem<ChannelConfig>(STORAGE_KEYS.CHANNELS, channelId);
    setMissingKey(!ch?.userApiKey);
  }, [channelId]);

  function handleAgentChange(id: string) {
    setAgentId(id);
    setChannelId("");
    setLastRun(null);
  }

  function handleChannelChange(id: string) {
    setChannelId(id);
    setLastRun(null);
  }

  function handleRerun() {
    // placeholder — שולח מחדש את ההודעה האחרונה דרך ה-chat-panel
  }

  function handleCompare() {
    // placeholder — ניתן לפתוח מסך השוואה בהמשך
  }

  function handleSaveMemory() {
    if (!lastRun) return;
    saveMemoryFromRun({
      agentId: lastRun.agentId,
      runId: lastRun.id,
      channelId: lastRun.channelId,
      content: lastRun.response,
      source: "playground_manual",
    });
    const updated = { ...lastRun, memorySaved: true };
    upsertItem(STORAGE_KEYS.EXPERIMENT_RUNS, updated);
    setLastRun(updated);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 h-[calc(100vh-4rem)]">
      <div className="flex items-center gap-2 mb-4">
        <FlaskConical className="w-5 h-5 text-neutral-950" />
        <h1 className="text-lg font-bold text-neutral-950">Playground</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 h-[calc(100%-3rem)]">
        <aside className="flex flex-col gap-4 overflow-y-auto">
          <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-neutral-500 mb-1.5 block">
                סוכן
              </label>
              <AgentSelector value={agentId} onChange={handleAgentChange} />
            </div>
            <div>
              <label className="text-xs font-medium text-neutral-500 mb-1.5 block">
                ערוץ
              </label>
              <ChannelSelector
                agentId={agentId}
                value={channelId}
                onChange={handleChannelChange}
              />
            </div>
          </div>

          {missingKey && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-700 mb-1">חסר מפתח API</p>
                <p className="text-[10px] text-amber-600 leading-relaxed">
                  הערוץ הנבחר עדיין לא מוגדר עם מפתח inference.{" "}
                  <Link href={`/agents/${agentId}`} className="underline font-bold">
                    הגדר מפתח בסטודיו
                  </Link>
                </p>
              </div>
            </div>
          )}

          <div className="bg-white border border-neutral-200 rounded-xl p-4">
            <h2 className="text-xs font-bold text-neutral-950 mb-3">
              פרטי ריצה אחרונה
            </h2>
            <RunMetadata
              run={lastRun}
              onRerun={handleRerun}
              onCompare={handleCompare}
              onSaveMemory={handleSaveMemory}
            />
          </div>
        </aside>

        <section className="min-h-0">
          <ChatPanel
            agentId={agentId}
            channelId={channelId}
            onRunUpdate={setLastRun}
          />
        </section>
      </div>
    </div>
  );
}
