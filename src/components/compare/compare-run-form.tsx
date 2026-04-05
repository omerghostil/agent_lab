"use client";

import { useState, useRef } from "react";
import { GitCompare, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { Agent } from "@/modules/agents/models/agent";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface CompareSlot {
  agentId: string;
  channelId: string;
}

interface CompareRunFormProps {
  agents: Agent[];
  channels: ChannelConfig[];
  onRun: (slots: CompareSlot[], inputText: string, imageFile?: File) => void;
  isRunning: boolean;
}

export function CompareRunForm({
  agents,
  channels,
  onRun,
  isRunning,
}: CompareRunFormProps) {
  const [slots, setSlots] = useState<CompareSlot[]>([
    { agentId: "", channelId: "" },
    { agentId: "", channelId: "" },
  ]);
  const [inputText, setInputText] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function updateSlot(index: number, field: keyof CompareSlot, value: string) {
    setSlots((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      if (field === "agentId") {
        next[index].channelId = "";
      }
      return next;
    });
  }

  function addSlot() {
    if (slots.length < 3) {
      setSlots((prev) => [...prev, { agentId: "", channelId: "" }]);
    }
  }

  function removeSlot(index: number) {
    if (slots.length > 2) {
      setSlots((prev) => prev.filter((_, i) => i !== index));
    }
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function getChannelsForAgent(agentId: string) {
    return channels.filter((c) => c.agentId === agentId && c.isActive);
  }

  const isValid =
    inputText.trim().length > 0 &&
    slots.every((s) => s.agentId && s.channelId);

  return (
    <div className="border border-neutral-200 rounded-2xl p-6 bg-white space-y-6">
      <div className="space-y-4">
        <label className="text-xs font-bold text-neutral-500 uppercase tracking-wide">
          תמונה (אופציונלי)
        </label>
        {imagePreview ? (
          <div className="relative w-fit">
            <img
              src={imagePreview}
              alt="קלט"
              className="h-32 w-auto rounded-xl border border-neutral-200 object-cover"
            />
            <button
              onClick={clearImage}
              className="absolute -top-2 -left-2 w-6 h-6 bg-neutral-950 text-white rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-24 border-2 border-dashed border-neutral-200 rounded-xl flex flex-col items-center justify-center gap-2 text-neutral-400 hover:border-neutral-300 hover:text-neutral-500 transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span className="text-xs">לחץ להעלאת תמונה</span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold text-neutral-500 uppercase tracking-wide">
          שאלה / פרומפט
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="מה תרצה לשאול את הסוכנים?"
          rows={3}
          className="w-full border border-neutral-200 rounded-xl p-4 text-sm resize-none focus:outline-none focus:border-neutral-400 transition-colors"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-neutral-500 uppercase tracking-wide">
            סוכנים להשוואה
          </label>
          {slots.length < 3 && (
            <button
              onClick={addSlot}
              className="text-xs text-neutral-400 hover:text-neutral-600 transition-colors"
            >
              + הוסף סוכן
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {slots.map((slot, index) => (
            <div
              key={index}
              className={cn(
                "border border-neutral-200 rounded-xl p-4 space-y-3 relative",
                "hover:border-neutral-300 transition-colors"
              )}
            >
              {slots.length > 2 && (
                <button
                  onClick={() => removeSlot(index)}
                  className="absolute top-2 left-2 w-5 h-5 text-neutral-300 hover:text-neutral-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                סוכן {index + 1}
              </div>
              <Select
                value={slot.agentId}
                onValueChange={(v) => updateSlot(index, "agentId", v)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="בחר סוכן" />
                </SelectTrigger>
                <SelectContent>
                  {agents.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {slot.agentId && (
                <Select
                  value={slot.channelId}
                  onValueChange={(v) => updateSlot(index, "channelId", v)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="בחר ערוץ" />
                  </SelectTrigger>
                  <SelectContent>
                    {getChannelsForAgent(slot.agentId).map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} ({c.model})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          ))}
        </div>
      </div>

      <Button
        onClick={() => onRun(slots, inputText, imageFile ?? undefined)}
        disabled={!isValid || isRunning}
        className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-12 px-7 text-sm font-bold w-full sm:w-auto"
      >
        <GitCompare className="w-4 h-4" />
        {isRunning ? "מריץ השוואה…" : "השווה"}
      </Button>
    </div>
  );
}
