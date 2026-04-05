"use client";

import {
  Camera,
  Bell,
  Radio,
  Users,
  BarChart3,
  Brain,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: Camera,
    title: "צ'אט חי עם מצלמה",
    description: "שלח תמונה מהמצלמה או פיד חי, קבל ניתוח מיידי מהסוכן",
  },
  {
    icon: Bell,
    title: "הודעות מתוזמנות",
    description:
      'הגדר בדיקות אוטומטיות — הסוכן יסרוק ויעדכן לפי לו"ז שתקבע',
  },
  {
    icon: Radio,
    title: "פידים חיים",
    description: "חבר ערוצי RTSP, WebRTC או כל פרוטוקול מצלמה לסוכן שלך",
  },
  {
    icon: Users,
    title: "Agent Studio",
    description:
      "צור, הגדר ונהל סוכנים עם אשף אינטראקטיבי — זהות, ידע, מודל ואבטחה",
  },
  {
    icon: BarChart3,
    title: "השוואה ואנליטיקס",
    description: "השווה סוכנים, מדוד ביצועים, עקוב אחר עלויות ושימוש",
  },
  {
    icon: Brain,
    title: "זיכרון ארוך טווח",
    description:
      "הסוכן זוכר שיחות קודמות, מסכם תובנות ובונה הקשר לאורך זמן",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function FeaturesSection() {
  return (
    <section className="border-t border-neutral-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-5">
            יכולות הפלטפורמה
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950">
            כל מה שצריך כדי לנהל סוכני Vision AI
            <br />
            <span className="text-neutral-400">ממקום אחד.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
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
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
