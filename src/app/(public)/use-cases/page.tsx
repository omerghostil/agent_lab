"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { GhostAmbient } from "@/components/layout/ghost-ambient";
import { CtaSection } from "@/components/landing/cta-section";
import { SECTORS } from "@/lib/use-cases-data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export default function UseCasesIndexPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <GhostAmbient />
      <LandingNavbar />

      <main className="flex-1">
        <section className="relative bg-white overflow-hidden">
          <div className="absolute inset-0 dot-grid pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-6 py-24 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="text-center mb-16"
            >
              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-5">
                Use Cases
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-4">
                לכל סביבה.
                <br />
                <span className="text-neutral-400">לכל סיכון.</span>
              </h1>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-2xl mx-auto">
                Ghost Agent Lab מתחבר למצלמות אבטחה קיימות ומפעיל סוכני Vision AI
                שמזהים מפגעים, מונעים תאונות, ומתריעים על מצבי חירום — בזמן אמת,
                24/7, בלי הפסקה.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {SECTORS.map((sector) => {
                const Icon = sector.icon;
                return (
                  <motion.div key={sector.slug} variants={cardVariants}>
                    <Link
                      href={`/use-cases/${sector.slug}`}
                      className={cn(
                        "block border border-neutral-200 rounded-2xl p-6 bg-white",
                        "hover:border-neutral-300 transition-colors group"
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-200 transition-colors">
                          <Icon
                            className="w-5 h-5 text-neutral-500"
                            strokeWidth={1.5}
                          />
                        </div>
                        <ArrowLeft className="w-4 h-4 text-neutral-300 group-hover:text-neutral-500 transition-colors" />
                      </div>
                      <h3 className="font-bold text-sm mb-1 text-neutral-950">
                        {sector.name}
                      </h3>
                      <p className="text-xs text-neutral-400 font-bold mb-3">
                        {sector.tagline}
                      </p>
                      <p className="text-xs text-neutral-500 leading-relaxed">
                        {sector.description}
                      </p>
                      <div className="mt-4 pt-3 border-t border-neutral-100">
                        <span className="text-[10px] text-neutral-400 font-bold">
                          {sector.useCases.length} דוגמאות שימוש
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <CtaSection />
      </main>

      <LandingFooter />
    </div>
  );
}
