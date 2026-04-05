"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getItems, STORAGE_KEYS } from "@/lib/storage";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface ChannelSelectorProps {
  agentId: string;
  value: string;
  onChange: (channelId: string) => void;
}

export function ChannelSelector({ agentId, value, onChange }: ChannelSelectorProps) {
  const [channels, setChannels] = useState<ChannelConfig[]>([]);

  useEffect(() => {
    if (!agentId) {
      setChannels([]);
      return;
    }
    const loaded = getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS).filter(
      (c) => c.agentId === agentId && c.isActive
    );
    setChannels(loaded);
  }, [agentId]);

  if (!agentId) {
    return (
      <p className="text-xs text-neutral-400">בחר סוכן קודם</p>
    );
  }

  if (channels.length === 0) {
    return (
      <p className="text-xs text-neutral-400">אין ערוצים לסוכן זה</p>
    );
  }

  return (
    <Select value={value} onValueChange={onChange} dir="rtl">
      <SelectTrigger className="w-full bg-white border-neutral-200 text-sm">
        <SelectValue placeholder="בחר ערוץ" />
      </SelectTrigger>
      <SelectContent>
        {channels.map((ch) => (
          <SelectItem key={ch.id} value={ch.id}>
            <span>{ch.name}</span>
            <span className="text-neutral-400 text-xs mr-2">
              {ch.provider} / {ch.model}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
