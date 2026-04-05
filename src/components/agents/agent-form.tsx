"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import type { AgentVersion } from "@/modules/agents/models/agent";
import { AgentTabs, TabsContent } from "./agent-tabs";
import { ChannelManager } from "./channel-manager";

interface AgentFormProps {
  version: AgentVersion;
  onChange: (version: AgentVersion) => void;
  agentId: string;
}

export function AgentForm({ version, onChange, agentId }: AgentFormProps) {
  return (
    <AgentTabs>
      <TabsContent value="identity">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-xs font-bold mb-1.5 block">תפקיד</Label>
              <Textarea
                value={version.identity.role}
                onChange={(e) =>
                  onChange({ ...version, identity: { ...version.identity, role: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={4}
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">טון שיח</Label>
              <Input
                value={version.identity.tone}
                onChange={(e) =>
                  onChange({ ...version, identity: { ...version.identity, tone: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">נושאים פרואקטיביים (שורה לכל נושא)</Label>
              <Textarea
                value={version.identity.proactiveTopics.join("\n")}
                onChange={(e) =>
                  onChange({
                    ...version,
                    identity: {
                      ...version.identity,
                      proactiveTopics: e.target.value.split("\n").filter(Boolean),
                    },
                  })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={3}
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">נושאים אסורים (שורה לכל נושא)</Label>
              <Textarea
                value={version.identity.forbiddenTopics.join("\n")}
                onChange={(e) =>
                  onChange({
                    ...version,
                    identity: {
                      ...version.identity,
                      forbiddenTopics: e.target.value.split("\n").filter(Boolean),
                    },
                  })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="knowledge">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-xs font-bold mb-1.5 block">רקע ומידע</Label>
              <Textarea
                value={version.knowledge.backgroundContext}
                onChange={(e) =>
                  onChange({ ...version, knowledge: { ...version.knowledge, backgroundContext: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={8}
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">מידע מותר לגילוי</Label>
              <Textarea
                value={version.knowledge.allowedDisclosures}
                onChange={(e) =>
                  onChange({ ...version, knowledge: { ...version.knowledge, allowedDisclosures: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={4}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="image">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-xs font-bold mb-1.5 block">שיטת ניתוח</Label>
              <Input
                value={version.imagePolicy.analysisMethod}
                onChange={(e) =>
                  onChange({ ...version, imagePolicy: { ...version.imagePolicy, analysisMethod: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">מדיניות דחיסה</Label>
              <select
                value={version.imagePolicy.compressionPolicy}
                onChange={(e) =>
                  onChange({
                    ...version,
                    imagePolicy: { ...version.imagePolicy, compressionPolicy: e.target.value as "auto" | "manual" | "none" },
                  })
                }
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
              >
                <option value="auto">אוטומטי</option>
                <option value="manual">ידני</option>
                <option value="none">ללא</option>
              </select>
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">מדיניות שמירת תמונה</Label>
              <select
                value={version.imagePolicy.savePolicy}
                onChange={(e) =>
                  onChange({
                    ...version,
                    imagePolicy: { ...version.imagePolicy, savePolicy: e.target.value as "full" | "metadata_only" | "none" },
                  })
                }
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
              >
                <option value="full">שמירה מלאה</option>
                <option value="metadata_only">מטא-דאטה בלבד</option>
                <option value="none">ללא שמירה</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="response">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-xs font-bold mb-1.5 block">תבנית תשובה</Label>
              <select
                value={version.responseFormat.template}
                onChange={(e) =>
                  onChange({
                    ...version,
                    responseFormat: { ...version.responseFormat, template: e.target.value as "free" | "json" | "bullet_summary" | "alert_format" },
                  })
                }
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
              >
                <option value="free">חופשי</option>
                <option value="json">JSON</option>
                <option value="bullet_summary">נקודות תמציתיות</option>
                <option value="alert_format">פורמט התראה</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-bold mb-1.5 block">Temperature</Label>
                <Input
                  type="number"
                  step={0.1}
                  min={0}
                  max={2}
                  value={version.responseFormat.temperature}
                  onChange={(e) =>
                    onChange({ ...version, responseFormat: { ...version.responseFormat, temperature: parseFloat(e.target.value) || 0 } })
                  }
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <Label className="text-xs font-bold mb-1.5 block">מקסימום Tokens</Label>
                <Input
                  type="number"
                  value={version.responseFormat.maxOutputTokens}
                  onChange={(e) =>
                    onChange({ ...version, responseFormat: { ...version.responseFormat, maxOutputTokens: parseInt(e.target.value) || 4096 } })
                  }
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">רמת ביטחון מינימלית (%)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={version.responseFormat.minConfidence}
                onChange={(e) =>
                  onChange({ ...version, responseFormat: { ...version.responseFormat, minConfidence: parseInt(e.target.value) || 0 } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">מדיניות שאלות המשך</Label>
              <select
                value={version.responseFormat.followUpPolicy}
                onChange={(e) =>
                  onChange({
                    ...version,
                    responseFormat: { ...version.responseFormat, followUpPolicy: e.target.value as "always_ask" | "ask_when_uncertain" | "never_ask" },
                  })
                }
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
              >
                <option value="always_ask">תמיד לשאול</option>
                <option value="ask_when_uncertain">לשאול כשיש אי-ודאות</option>
                <option value="never_ask">לא לשאול</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="memory">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={version.memoryPolicy.autoSave}
                onChange={(e) =>
                  onChange({ ...version, memoryPolicy: { ...version.memoryPolicy, autoSave: e.target.checked } })
                }
                className="rounded"
              />
              <Label className="text-xs font-bold">שמירה אוטומטית לזיכרון</Label>
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">סף סיכום (מספר ריצות)</Label>
              <Input
                type="number"
                value={version.memoryPolicy.summarizeThreshold}
                onChange={(e) =>
                  onChange({ ...version, memoryPolicy: { ...version.memoryPolicy, summarizeThreshold: parseInt(e.target.value) || 10 } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={version.memoryPolicy.memoryOnlyMode}
                onChange={(e) =>
                  onChange({ ...version, memoryPolicy: { ...version.memoryPolicy, memoryOnlyMode: e.target.checked } })
                }
                className="rounded"
              />
              <Label className="text-xs font-bold">מצב זיכרון בלבד (ללא ניתוח תמונה)</Label>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="model">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-bold mb-1.5 block">ספק</Label>
                <select
                  value={version.modelConfig.provider}
                  onChange={(e) =>
                    onChange({ ...version, modelConfig: { ...version.modelConfig, provider: e.target.value as "openai" | "gemini" } })
                  }
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
                >
                  <option value="openai">OpenAI</option>
                  <option value="gemini">Gemini</option>
                </select>
              </div>
              <div>
                <Label className="text-xs font-bold mb-1.5 block">מודל</Label>
                <select
                  value={version.modelConfig.model}
                  onChange={(e) =>
                    onChange({ ...version, modelConfig: { ...version.modelConfig, model: e.target.value } })
                  }
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
                >
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="gpt-4o-mini">GPT-4o Mini</option>
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="text-xs font-bold mb-1.5 block">Timeout (ms)</Label>
                <Input
                  type="number"
                  value={version.modelConfig.timeoutMs}
                  onChange={(e) =>
                    onChange({ ...version, modelConfig: { ...version.modelConfig, timeoutMs: parseInt(e.target.value) || 60000 } })
                  }
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <Label className="text-xs font-bold mb-1.5 block">תקציב ריצה ($)</Label>
                <Input
                  type="number"
                  step={0.1}
                  value={version.modelConfig.runBudgetUsd}
                  onChange={(e) =>
                    onChange({ ...version, modelConfig: { ...version.modelConfig, runBudgetUsd: parseFloat(e.target.value) || 1 } })
                  }
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <Label className="text-xs font-bold mb-1.5 block">תקציב חודשי ($)</Label>
                <Input
                  type="number"
                  value={version.modelConfig.monthlyBudgetUsd}
                  onChange={(e) =>
                    onChange({ ...version, modelConfig: { ...version.modelConfig, monthlyBudgetUsd: parseFloat(e.target.value) || 50 } })
                  }
                  className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="channels">
        <ChannelManager agentId={agentId} agentVersionId={version.id} />
      </TabsContent>

      <TabsContent value="security">
        <Card className="border border-neutral-200 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-xs font-bold mb-1.5 block">רמת סודיות</Label>
              <select
                value={version.securityPolicy.confidentialityLevel}
                onChange={(e) =>
                  onChange({
                    ...version,
                    securityPolicy: { ...version.securityPolicy, confidentialityLevel: e.target.value as "open" | "restricted" | "classified" },
                  })
                }
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs focus:border-neutral-500 transition-colors outline-none"
              >
                <option value="open">פתוח</option>
                <option value="restricted">מוגבל</option>
                <option value="classified">מסווג</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={version.securityPolicy.redactLogs}
                onChange={(e) =>
                  onChange({ ...version, securityPolicy: { ...version.securityPolicy, redactLogs: e.target.checked } })
                }
                className="rounded"
              />
              <Label className="text-xs font-bold">הסתרת לוגים רגישים</Label>
            </div>
            <div>
              <Label className="text-xs font-bold mb-1.5 block">גבול מידע מקסימלי</Label>
              <Textarea
                value={version.securityPolicy.maxInfoBoundary}
                onChange={(e) =>
                  onChange({ ...version, securityPolicy: { ...version.securityPolicy, maxInfoBoundary: e.target.value } })
                }
                className="bg-neutral-50 border-neutral-200 rounded-lg text-xs"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </AgentTabs>
  );
}
