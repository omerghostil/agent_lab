"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChatMessage {
  role: "user" | "agent";
  text: string;
}

const MESSAGES: ChatMessage[] = [
  { role: "user", text: "מה אתה רואה עכשיו במצלמה הראשית?" },
  {
    role: "agent",
    text: "אני רואה את הכניסה הראשית. שני אנשים עוברים ליד הגדר, רכב חונה בצד שמאל. אין חריגות כרגע.",
  },
  { role: "user", text: "תבדוק אם היתה תנועה חשודה ב-30 הדקות האחרונות" },
  {
    role: "agent",
    text: "סרקתי את הפיד. ב-22:14 זוהתה דמות שנעצרה ליד הגדר למשך 47 שניות ואז המשיכה. מסומן כאירוע לבדיקה.",
  },
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-neutral-500"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

export function ChatMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
      className="rounded-2xl overflow-hidden border border-neutral-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
    >
      <div className="bg-neutral-50 px-4 py-3 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-neutral-200" />
          <span className="w-3 h-3 rounded-full bg-neutral-200" />
          <span className="w-3 h-3 rounded-full bg-neutral-200" />
        </div>
        <div className="flex-1 flex justify-center">
          <span className="text-[11px] text-neutral-400 bg-neutral-100 rounded-md px-3 py-1">
            ghost-agent.app/chat
          </span>
        </div>
      </div>

      <div className="bg-neutral-950 rounded-b-2xl p-4 space-y-3 min-h-[320px]">
        {MESSAGES.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + i * 0.25 }}
            className={cn(
              "flex items-start gap-2",
              msg.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {msg.role === "agent" && (
              <Image
                src="/ghost-icon.png"
                alt="Ghost"
                width={28}
                height={28}
                className="rounded-lg mt-0.5 shrink-0"
              />
            )}
            <div
              className={cn(
                "rounded-xl text-sm px-3.5 py-2.5 max-w-[80%] leading-relaxed",
                msg.role === "user"
                  ? "bg-neutral-800 border border-neutral-700 text-neutral-200"
                  : "bg-neutral-900 border border-neutral-800 text-white"
              )}
            >
              {msg.text}
            </div>
            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[10px] font-bold text-neutral-400">
                  OM
                </span>
              </div>
            )}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex items-start gap-2"
        >
          <Image
            src="/ghost-icon.png"
            alt="Ghost"
            width={28}
            height={28}
            className="rounded-lg mt-0.5 shrink-0"
          />
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl">
            <TypingIndicator />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
