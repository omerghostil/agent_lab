"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const AGENT_TABS = [
  { value: "identity", label: "זהות" },
  { value: "knowledge", label: "ידע" },
  { value: "image", label: "תמונה" },
  { value: "response", label: "תשובה" },
  { value: "memory", label: "זיכרון" },
  { value: "model", label: "מודל" },
  { value: "channels", label: "ערוצים" },
  { value: "security", label: "אבטחה" },
] as const;

export type AgentTabValue = (typeof AGENT_TABS)[number]["value"];

interface AgentTabsProps {
  children: React.ReactNode;
  defaultTab?: AgentTabValue;
  className?: string;
}

export function AgentTabs({
  children,
  defaultTab = "identity",
  className,
}: AgentTabsProps) {
  return (
    <Tabs defaultValue={defaultTab} className={cn("w-full", className)} dir="rtl">
      <TabsList className="mb-6 bg-neutral-50 border border-neutral-200 rounded-xl p-1 flex flex-wrap gap-1 w-full justify-start overflow-x-auto">
        {AGENT_TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="text-xs rounded-lg">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}

export { TabsContent };
