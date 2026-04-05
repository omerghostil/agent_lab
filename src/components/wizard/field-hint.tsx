"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

type ImpactArea = "דיוק" | "עלות" | "אבטחה" | "זיכרון" | "התנהגות";

interface FieldHintProps {
  label: string;
  hint: string;
  required?: boolean;
  impact?: ImpactArea[];
  children: React.ReactNode;
}

const IMPACT_STYLES: Record<ImpactArea, string> = {
  "דיוק": "bg-neutral-100 text-neutral-600",
  "עלות": "bg-amber-50 text-amber-700",
  "אבטחה": "bg-red-50 text-red-600",
  "זיכרון": "bg-blue-50 text-blue-600",
  "התנהגות": "bg-neutral-100 text-neutral-600",
};

export function FieldHint({
  label,
  hint,
  required,
  impact,
  children,
}: FieldHintProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <Label className="text-xs text-neutral-700 font-bold">{label}</Label>
        {required !== undefined && (
          <span
            className={cn(
              "text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded",
              required
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-400"
            )}
          >
            {required ? "חובה" : "אופציונלי"}
          </span>
        )}
        <button
          type="button"
          onClick={() => setShowHint(!showHint)}
          onMouseEnter={() => setShowHint(true)}
          onMouseLeave={() => setShowHint(false)}
          className="text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
        {impact && impact.length > 0 && (
          <div className="flex items-center gap-1 mr-auto">
            {impact.map((area) => (
              <span
                key={area}
                className={cn(
                  "text-[9px] font-bold px-1.5 py-0.5 rounded",
                  IMPACT_STYLES[area]
                )}
              >
                {area}
              </span>
            ))}
          </div>
        )}
      </div>
      {showHint && (
        <div className="bg-neutral-50 border border-neutral-100 rounded-lg px-3 py-2 text-xs text-neutral-600 leading-relaxed">
          {hint}
        </div>
      )}
      {children}
    </div>
  );
}
