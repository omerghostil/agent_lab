"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChatMockup } from "./chat-mockup";

export function HeroSection() {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-2 mb-8">
              <Image
                src="/ghost-icon.png"
                alt="Ghost"
                width={28}
                height={28}
                className="rounded-lg"
              />
              <span className="text-sm font-bold tracking-[0.15em] text-neutral-950 uppercase">
                Agent Lab
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              הסוכנים החכמים שלך.
              <br />
              המצלמות שלך.
              <br />
              <span className="text-neutral-400">בזמן אמת.</span>
            </h1>

            <p className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-lg mb-10">
              פלטפורמת Vision AI שמאפשרת למפתחים לחבר מצלמות אבטחה לסוכנים
              חכמים, לשוחח איתם בזמן אמת ולהגדיר בדיקות אוטומטיות מתוזמנות.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <Button asChild className="bg-neutral-950 text-white rounded-full h-12 px-7 text-sm font-bold hover:bg-neutral-800">
                <Link href="/login">כניסה ל-Agent Lab</Link>
              </Button>
              <Button
                variant="outline"
                className={cn(
                  "rounded-full h-12 px-7 text-sm font-bold",
                  "border-neutral-300 text-neutral-700 hover:bg-neutral-50"
                )}
                onClick={() => {
                  document
                    .getElementById("how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                גלה עוד
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <ChatMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
