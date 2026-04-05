"use client";

import {
  Shield,
  Eye,
  Crosshair,
  Home,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AgentCard {
  name: string;
  type: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>;
}

const AGENTS: AgentCard[] = [
  {
    name: "שדה",
    type: "בטחוני",
    icon: Shield,
    description: "ניתוח סיכונים, חדירות לפרימטר, חפצים נטושים",
  },
  {
    name: "צופה",
    type: "ציבורי",
    icon: Eye,
    description: "מפגעים, צפיפות, ונדליזם, תשתיות לקויות",
  },
  {
    name: "נשר",
    type: "צבאי",
    icon: Crosshair,
    description: "תנועת כוחות, שינויי שטח, הפרות פרימטר",
  },
  {
    name: "הבית",
    type: "ביתי",
    icon: Home,
    description: "משלוחים, תנועה חשודה, תחזוקה, חיות",
  },
  {
    name: "נץ",
    type: "עסקי",
    icon: Building2,
    description: "גניבה, תקלות, כניסה לא מורשית, דלתות פתוחות",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function AgentsShowcase() {
  return (
    <section className="bg-neutral-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold border border-neutral-700 rounded-full px-3 py-1 mb-5">
            הכירו את הסוכנים
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            5 סוכנים מוכנים לפעולה
          </h2>
          <p className="text-base text-neutral-400 mt-4 max-w-lg mx-auto">
            כל סוכן מותאם לסביבה ספציפית — מביטחוני ועד ביתי
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {AGENTS.map((agent) => {
            const Icon = agent.icon;
            return (
              <motion.div
                key={agent.name}
                variants={cardVariants}
                whileHover={{ borderColor: "rgb(115 115 115)" }}
                className={cn(
                  "rounded-xl border border-neutral-800 bg-neutral-900/70 p-5",
                  "transition-colors"
                )}
              >
                <Icon
                  className="w-5 h-5 text-neutral-500 mb-3"
                  strokeWidth={1.5}
                />
                <h3 className="text-sm font-bold mb-1">{agent.name}</h3>
                <span className="inline-block text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-bold border border-neutral-700 rounded-full px-2 py-0.5 mb-3">
                  {agent.type}
                </span>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {agent.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
