"use client";

import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { Plus, Trash2, Key, ShieldCheck, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getItems, setItems, STORAGE_KEYS } from "@/lib/storage";
import type { ChannelConfig } from "@/modules/channels/models/channel-config";

interface ChannelManagerProps {
  agentId: string;
  agentVersionId: string;
}

function ApiKeyInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        type={visible ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-neutral-50 border-neutral-200 rounded-lg text-xs font-mono pl-9"
        placeholder={placeholder}
        dir="ltr"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-neutral-400 hover:text-neutral-600 transition-colors"
      >
        {visible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}

export function ChannelManager({ agentId, agentVersionId }: ChannelManagerProps) {
  const [channels, setChannels] = useState<ChannelConfig[]>([]);

  useEffect(() => {
    const all = getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS);
    setChannels(all.filter((c) => c.agentId === agentId));
  }, [agentId]);

  function persistChannels(updated: ChannelConfig[]) {
    const all = getItems<ChannelConfig>(STORAGE_KEYS.CHANNELS);
    const otherAgents = all.filter((c) => c.agentId !== agentId);
    setItems(STORAGE_KEYS.CHANNELS, [...otherAgents, ...updated]);
    setChannels(updated);
  }

  function handleAdd() {
    const newChannel: ChannelConfig = {
      id: uuid(),
      agentId,
      agentVersionId,
      name: `ערוץ ${channels.length + 1}`,
      purpose: "",
      isActive: true,
      provider: "openai",
      model: "gpt-4o",
      userApiKey: "",
      adminApiKey: "",
      overrides: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    persistChannels([...channels, newChannel]);
  }

  function handleUpdate(id: string, updates: Partial<ChannelConfig>) {
    const updated = channels.map((c) =>
      c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
    );
    persistChannels(updated);
  }

  function handleRemove(id: string) {
    persistChannels(channels.filter((c) => c.id !== id));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">ערוצי תקשורת</h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            לכל ערוץ ספק, מודל ומפתחות נפרדים
          </p>
        </div>
        <Button
          onClick={handleAdd}
          variant="outline"
          className="border-neutral-300 text-neutral-600 hover:bg-neutral-50 rounded-full h-9 px-4 text-xs"
        >
          <Plus className="w-3.5 h-3.5 ml-1.5" />
          הוסף ערוץ
        </Button>
      </div>

      {channels.length === 0 && (
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="flex flex-col items-center py-12">
            <Key className="w-8 h-8 text-neutral-300 mb-3" />
            <p className="text-neutral-500 text-xs mb-1 font-bold">אין ערוצים עדיין</p>
            <p className="text-neutral-400 text-xs mb-4 text-center max-w-xs">
              צור ערוץ, בחר ספק ומודל, הזן מפתח API — והסוכן יהיה מוכן לעבודה
            </p>
            <Button
              onClick={handleAdd}
              className="bg-neutral-950 text-white hover:bg-neutral-800 rounded-full h-9 px-5 text-xs font-bold"
            >
              צור ערוץ ראשון
            </Button>
          </CardContent>
        </Card>
      )}

      {channels.map((channel) => {
        const hasApiKey = channel.userApiKey.length > 0;
        const hasAdminKey = channel.adminApiKey.length > 0;

        return (
          <Card
            key={channel.id}
            className={cn(
              "border rounded-2xl transition-colors",
              hasApiKey ? "border-neutral-200" : "border-amber-200 bg-amber-50/30"
            )}
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                    {channel.provider} / {channel.model}
                  </span>
                  {!hasApiKey && (
                    <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold">
                      <AlertTriangle className="w-3 h-3" />
                      חסר מפתח
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleRemove(channel.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold mb-1 block">שם הערוץ</Label>
                  <Input
                    value={channel.name}
                    onChange={(e) => handleUpdate(channel.id, { name: e.target.value })}
                    className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold mb-1 block">מטרה</Label>
                  <Input
                    value={channel.purpose}
                    onChange={(e) => handleUpdate(channel.id, { purpose: e.target.value })}
                    className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                    placeholder="למשל: ניסוי ראשוני, ניתוח תמונות..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold mb-1 block">ספק</Label>
                  <select
                    value={channel.provider}
                    onChange={(e) =>
                      handleUpdate(channel.id, { provider: e.target.value as "openai" | "gemini" })
                    }
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
                  >
                    <option value="openai">OpenAI</option>
                    <option value="gemini">Gemini</option>
                  </select>
                </div>
                <div>
                  <Label className="text-xs font-bold mb-1 block">מודל</Label>
                  <select
                    value={channel.model}
                    onChange={(e) => handleUpdate(channel.id, { model: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
                  >
                    {channel.provider === "openai" ? (
                      <>
                        <option value="gpt-4o">GPT-4o</option>
                        <option value="gpt-4o-mini">GPT-4o Mini</option>
                      </>
                    ) : (
                      <>
                        <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                        <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-4 space-y-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <Key className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-xs font-bold text-neutral-700">מפתחות API</span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Label className="text-xs font-bold">
                      מפתח Inference
                    </Label>
                    <span className="text-[10px] text-red-500 font-bold">חובה</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mb-1.5">
                    משמש לשליחת הודעות, ניתוח תמונות וקבלת תשובות מהמודל
                  </p>
                  <ApiKeyInput
                    value={channel.userApiKey}
                    onChange={(v) => handleUpdate(channel.id, { userApiKey: v })}
                    placeholder={channel.provider === "openai" ? "sk-proj-..." : "AIza..."}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-3 h-3 text-neutral-400" />
                    <Label className="text-xs font-bold">
                      מפתח Admin / Usage
                    </Label>
                    <span className="text-[10px] text-neutral-400 font-bold">אופציונלי</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mb-1.5">
                    משמש לשליפת נתוני usage ועלויות מהספק (אם נתמך). מופרד ממפתח ה-inference למניעת ערבוב הרשאות
                  </p>
                  <ApiKeyInput
                    value={channel.adminApiKey}
                    onChange={(v) => handleUpdate(channel.id, { adminApiKey: v })}
                    placeholder={channel.provider === "openai" ? "sk-admin-..." : "AIza..."}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  hasApiKey ? "bg-emerald-400" : "bg-amber-400"
                )} />
                <span className="text-[10px] text-neutral-500">
                  {hasApiKey && hasAdminKey && "inference + usage מוכן"}
                  {hasApiKey && !hasAdminKey && "inference מוכן, usage לא מוגדר"}
                  {!hasApiKey && "לא מוכן — הזן מפתח inference"}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {channels.length > 0 && (
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-4 text-xs text-neutral-500 leading-relaxed">
          <p className="font-bold text-neutral-700 mb-1">איך זה עובד?</p>
          <ul className="space-y-1 list-disc list-inside">
            <li><strong>מפתח Inference</strong> — נשלח לספק בכל הודעה/תמונה. נדרש כדי שהסוכן יענה.</li>
            <li><strong>מפתח Admin</strong> — משמש רק לשליפת נתוני צריכה ועלות מדשבורד הספק.</li>
            <li>המפתחות נשמרים לוקאלית בדפדפן בלבד ולא נשלחים לשום שרת חיצוני מלבד הספק עצמו.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
