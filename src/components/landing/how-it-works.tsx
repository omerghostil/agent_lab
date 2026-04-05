"use client";

import { Camera, Users, MessageSquare, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: Camera,
    title: "חבר מצלמה",
    description: "חבר כל מצלמת אבטחה או פיד חי לפלטפורמה תוך דקות",
  },
  {
    icon: Users,
    title: "בחר סוכן",
    description:
      "בחר סוכן Vision AI מותאם לסביבה שלך — ביתי, עסקי, ביטחוני או צבאי",
  },
  {
    icon: MessageSquare,
    title: "שוחח בזמן אמת",
    description: "שאל את הסוכן מה הוא רואה, בקש ניתוחים ותגובות מיידיות",
  },
  {
    icon: Calendar,
    title: "הגדר מתוזמנות",
    description:
      "תזמן בדיקות אוטומטיות — הסוכן יבדוק ויעדכן אותך גם כשאתה לא שם",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-neutral-100 bg-neutral-50/50"
    >
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-5">
            איך זה עובד
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950">
            מהמצלמה לתובנה — ב-4 צעדים
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={cardVariants}
                className={cn(
                  "border border-neutral-200 rounded-2xl p-6 bg-white",
                  "hover:border-neutral-300 transition-colors"
                )}
              >
                <Icon
                  className="w-5 h-5 text-neutral-400 mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="text-sm font-bold text-neutral-950 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
