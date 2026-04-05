"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertTriangle, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { GhostAmbient } from "@/components/layout/ghost-ambient";
import { SECTORS } from "@/lib/use-cases-data";

export default function SectorPage() {
  const { sector: slug } = useParams<{ sector: string }>();
  const sector = SECTORS.find((s) => s.slug === slug);

  if (!sector) return notFound();

  const Icon = sector.icon;
  const sectorIndex = SECTORS.findIndex((s) => s.slug === slug);
  const nextSector = SECTORS[(sectorIndex + 1) % SECTORS.length];
  const prevSector =
    SECTORS[(sectorIndex - 1 + SECTORS.length) % SECTORS.length];

  return (
    <div className="min-h-screen flex flex-col">
      <GhostAmbient />
      <LandingNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-neutral-950 text-white">
          <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <Link
                href="/use-cases"
                className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-300 text-xs font-bold transition-colors mb-8"
              >
                <ArrowRight className="w-3 h-3" />
                כל הסקטורים
              </Link>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold">
                    {sector.tagline}
                  </span>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                    {sector.name}
                  </h1>
                </div>
              </div>

              <p className="text-base md:text-lg text-neutral-400 leading-relaxed max-w-3xl mb-10">
                {sector.heroDescription}
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                <Button
                  asChild
                  className="bg-white text-neutral-950 hover:bg-neutral-200 rounded-full h-12 px-7 text-sm font-bold"
                >
                  <Link href="/login">התחל עכשיו</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white rounded-full h-12 px-7 text-sm"
                >
                  <Link href="/use-cases">סקטורים נוספים</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="border-t border-neutral-100">
          <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-14"
            >
              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-5">
                דוגמאות שימוש
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
                מה הסוכן מזהה ב{sector.name}
              </h2>
            </motion.div>

            <div className="space-y-8">
              {sector.useCases.map((uc, i) => (
                <motion.div
                  key={uc.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: i * 0.08,
                  }}
                  className="border border-neutral-200 rounded-2xl bg-white overflow-hidden"
                >
                  <div className="p-6 lg:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0">
                        <AlertTriangle
                          className="w-5 h-5 text-neutral-500"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-neutral-950 mb-2">
                          {uc.title}
                        </h3>
                        <p className="text-sm text-neutral-500 leading-relaxed">
                          {uc.description}
                        </p>
                      </div>
                    </div>

                    <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-5 mt-4">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-3">
                        דוגמאות מהשטח
                      </div>
                      <div className="space-y-3">
                        {uc.examples.map((ex, j) => (
                          <div
                            key={j}
                            className="flex items-start gap-2.5"
                          >
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-sm text-neutral-700 leading-relaxed">
                              {ex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Value proposition */}
        <section className="bg-neutral-50/50 border-t border-neutral-100">
          <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-14"
            >
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
                למה Ghost Agent Lab
                <br />
                <span className="text-neutral-400">ל{sector.name}?</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "24/7 ללא הפסקה",
                  desc: "הסוכן לא מתעייף, לא נרדם, ולא מפספס. ניטור רציף של כל מצלמה, כל שנייה.",
                },
                {
                  title: "התראה תוך שניות",
                  desc: "זיהוי מפגע או חריגה ודיווח מיידי — לפני שנגרם נזק, פציעה, או אבדן.",
                },
                {
                  title: "תיעוד אוטומטי לביקורת",
                  desc: "כל אירוע מתועד עם זמן, מיקום, ותמונה. מוכן לביקורת רגולטורית או תביעה.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.1,
                  }}
                  className="border border-neutral-200 rounded-2xl p-6 bg-white"
                >
                  <Shield
                    className="w-5 h-5 text-neutral-400 mb-4"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Nav between sectors */}
        <section className="border-t border-neutral-100">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between">
              <Link
                href={`/use-cases/${prevSector.slug}`}
                className={cn(
                  "flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-950 transition-colors",
                  "group"
                )}
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                {prevSector.name}
              </Link>
              <Link
                href={`/use-cases/${nextSector.slug}`}
                className={cn(
                  "flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-950 transition-colors",
                  "group"
                )}
              >
                {nextSector.name}
                <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-neutral-950 text-white border-t border-neutral-800">
          <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-[1.1]">
              מוכנים להפעיל סוכן
              <br />
              <span className="text-neutral-500">ב{sector.name}?</span>
            </h2>
            <p className="text-neutral-400 text-base mt-4 mb-8 max-w-lg mx-auto">
              חברו מצלמה, בחרו סוכן, והתחילו לקבל התראות — תוך דקות.
            </p>
            <Button
              asChild
              className="bg-white text-neutral-950 hover:bg-neutral-200 rounded-full h-12 px-8 text-sm font-bold"
            >
              <Link href="/login">כניסה ל-Agent Lab</Link>
            </Button>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
