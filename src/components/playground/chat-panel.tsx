"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { v4 as uuid } from "uuid";
import { Send, Clock, Coins, Cpu } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ImageUploader } from "./image-uploader";
import { LiveCameraCapture } from "./live-camera-capture";

import { buildAgentPrompt } from "@/modules/agents/services/build-agent-prompt";
import { resolveChannelRuntime } from "@/modules/channels/services/resolve-channel-runtime";
import type { InferenceResponse } from "@/modules/providers/services/provider-router";
import { prepareImageForModel } from "@/modules/images/services/prepare-image-for-model";
import { saveMemoryFromRun } from "@/modules/memory/services/memory-writer";
import { getItem, upsertItem, STORAGE_KEYS } from "@/lib/storage";

import type { Agent, AgentVersion } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";
import type { ChatSession, ChatMessage } from "@/modules/chats/models/chat-session";
import type { ExperimentRun } from "@/modules/runs/models/experiment-run";

interface ChatPanelProps {
  agentId: string;
  channelId: string;
  onRunUpdate: (run: ExperimentRun) => void;
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-2 max-w-[75%]">
      <div className="bg-neutral-950 text-white rounded-xl rounded-tr-none px-3.5 py-2.5">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce [animation-delay:0ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce [animation-delay:150ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex flex-col gap-1", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[75%] whitespace-pre-wrap text-sm leading-relaxed",
          isUser
            ? "bg-neutral-50 border border-neutral-100 rounded-xl rounded-tr-none px-3.5 py-2.5 text-neutral-950"
            : "bg-neutral-950 text-white rounded-xl rounded-tl-none px-3.5 py-2.5"
        )}
      >
        {message.content}
      </div>

      {!isUser && message.latencyMs > 0 && (
        <div className="flex items-center gap-3 px-1 text-[10px] text-neutral-500">
          <span className="flex items-center gap-0.5">
            <Clock className="w-2.5 h-2.5" />
            {message.latencyMs}ms
          </span>
          <span className="flex items-center gap-0.5">
            <Coins className="w-2.5 h-2.5" />
            ${message.costUsd.toFixed(6)}
          </span>
          <span className="flex items-center gap-0.5">
            <Cpu className="w-2.5 h-2.5" />
            {message.inputTokens}→{message.outputTokens}
          </span>
          <span className="text-neutral-600">{message.model}</span>
        </div>
      )}
    </div>
  );
}

export function ChatPanel({ agentId, channelId, onRunUpdate }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => uuid());

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 50);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    setMessages([]);
    setInput("");
    setImageFile(null);
  }, [agentId, channelId]);

  function handleImageSelect(file: File | null) {
    setImageFile(file);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text && !imageFile) return;
    if (!agentId || !channelId) return;

    const agent = getItem<Agent>(STORAGE_KEYS.AGENTS, agentId);
    if (!agent) return;
    const version = getItem<AgentVersion>(STORAGE_KEYS.AGENT_VERSIONS, agent.currentVersionId);
    if (!version) return;
    const channel = getItem<ChannelConfig>(STORAGE_KEYS.CHANNELS, channelId);
    if (!channel) return;

    const userMessage: ChatMessage = {
      id: uuid(),
      sessionId,
      role: "user",
      content: text,
      inputTokens: 0,
      outputTokens: 0,
      costUsd: 0,
      latencyMs: 0,
      model: "",
      provider: "",
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const systemPrompt = buildAgentPrompt(version);
      const runtime = resolveChannelRuntime(version, channel);

      let imageBase64: string | undefined;
      let imageMimeType: string | undefined;
      let inputType: "camera" | "upload" | "text_only" = "text_only";

      if (imageFile) {
        const prepared = await prepareImageForModel(imageFile);
        imageBase64 = prepared.base64;
        imageMimeType = prepared.mimeType;
        inputType = "upload";
        setImageFile(null);
      }

      const inferenceRes = await fetch("/api/playground", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: runtime.provider,
          model: runtime.model,
          apiKey: runtime.apiKey,
          systemPrompt,
          userMessage: text,
          imageBase64,
          imageMimeType,
          temperature: runtime.temperature,
          maxOutputTokens: runtime.maxOutputTokens,
          timeoutMs: runtime.timeoutMs,
        }),
      });
      const result: InferenceResponse = await inferenceRes.json();

      const assistantMessage: ChatMessage = {
        id: uuid(),
        sessionId,
        role: "assistant",
        content: result.error || result.content,
        inputTokens: result.inputTokens,
        outputTokens: result.outputTokens,
        costUsd: result.costUsd,
        latencyMs: result.latencyMs,
        model: result.model,
        provider: result.provider,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);

      const experimentRun: ExperimentRun = {
        id: uuid(),
        agentId,
        agentVersionId: version.id,
        channelId,
        sessionId,
        inputType,
        inputText: text,
        response: result.content,
        error: result.error,
        model: result.model,
        provider: result.provider,
        temperature: runtime.temperature,
        maxOutputTokens: runtime.maxOutputTokens,
        inputTokens: result.inputTokens,
        outputTokens: result.outputTokens,
        costUsd: result.costUsd,
        latencyMs: result.latencyMs,
        memorySaved: false,
        createdAt: new Date().toISOString(),
      };
      upsertItem(STORAGE_KEYS.EXPERIMENT_RUNS, experimentRun);
      onRunUpdate(experimentRun);

      const allMessages = [...messages, userMessage, assistantMessage];
      const session: ChatSession = {
        id: sessionId,
        channelId,
        agentId,
        agentVersionId: version.id,
        title: text.slice(0, 40),
        status: result.error ? "error" : "active",
        messages: allMessages,
        totalInputTokens: allMessages.reduce((s, m) => s + m.inputTokens, 0),
        totalOutputTokens: allMessages.reduce((s, m) => s + m.outputTokens, 0),
        totalCostUsd: allMessages.reduce((s, m) => s + m.costUsd, 0),
        averageCostPerMessage: allMessages.reduce((s, m) => s + m.costUsd, 0) / allMessages.length,
        averageLatencyMs:
          allMessages.filter((m) => m.latencyMs > 0).reduce((s, m) => s + m.latencyMs, 0) /
          (allMessages.filter((m) => m.latencyMs > 0).length || 1),
        messageCount: allMessages.length,
        createdAt: allMessages[0]?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      upsertItem(STORAGE_KEYS.CHAT_SESSIONS, session);

      if (version.memoryPolicy.autoSave && !result.error) {
        saveMemoryFromRun({
          agentId,
          runId: experimentRun.id,
          channelId,
          content: result.content,
          source: "playground_auto",
        });
        experimentRun.memorySaved = true;
        upsertItem(STORAGE_KEYS.EXPERIMENT_RUNS, experimentRun);
      }
    } catch {
      const errMessage: ChatMessage = {
        id: uuid(),
        sessionId,
        role: "assistant",
        content: "שגיאה בלתי צפויה בעת הרצת ה-inference.",
        inputTokens: 0,
        outputTokens: 0,
        costUsd: 0,
        latencyMs: 0,
        model: "",
        provider: "",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const isReady = agentId && channelId;

  return (
    <div className="flex flex-col h-full bg-neutral-950 rounded-xl overflow-hidden">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto"
      >
        <ScrollArea className="h-full">
          <div className="p-4 space-y-4 min-h-full flex flex-col justify-end">
            {messages.length === 0 && !isLoading && (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-neutral-600 text-sm">
                  {isReady ? "שלח הודעה כדי להתחיל" : "בחר סוכן וערוץ כדי להתחיל"}
                </p>
              </div>
            )}
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
          </div>
        </ScrollArea>
      </div>

      <div className="border-t border-neutral-800 p-3">
        <div className="flex items-end gap-2">
          <LiveCameraCapture onCapture={handleImageSelect} />
          <ImageUploader onSelect={handleImageSelect} />

          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isReady ? "כתוב הודעה..." : "בחר סוכן וערוץ"}
              disabled={!isReady || isLoading}
              rows={1}
              className={cn(
                "w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5",
                "text-sm text-white placeholder:text-neutral-600",
                "resize-none focus:outline-none focus:border-neutral-700",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                "max-h-32 min-h-[36px]"
              )}
              style={{ direction: "rtl" }}
            />
          </div>

          <button
            type="button"
            onClick={handleSend}
            disabled={!isReady || isLoading || (!input.trim() && !imageFile)}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center shrink-0",
              "bg-white text-neutral-950 hover:bg-neutral-200",
              "disabled:opacity-30 disabled:cursor-not-allowed",
              "active:scale-95 transition-all"
            )}
            aria-label="שלח"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
