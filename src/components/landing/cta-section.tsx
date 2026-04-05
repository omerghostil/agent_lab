"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="bg-neutral-950 text-white border-t border-neutral-800">
      <div className="max-w-4xl mx-auto px-6 py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
            מוכנים לראות את הסביבה שלכם
            <br />
            <span className="text-neutral-500">בעיניים חכמות?</span>
          </h2>

          <p className="text-base text-neutral-400 mb-10 max-w-md mx-auto">
            חברו מצלמה, בחרו סוכן, והתחילו לשוחח — תוך דקות.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button
              asChild
              className="bg-white text-neutral-950 rounded-full h-13 px-8 text-sm font-bold hover:bg-neutral-100"
            >
              <Link href="/login">כניסה ל-Agent Lab</Link>
            </Button>
            <Button
              variant="outline"
              className={cn(
                "rounded-full h-13 px-8 text-sm font-bold",
                "border-neutral-700 text-neutral-300 hover:bg-neutral-900 hover:text-white"
              )}
            >
              צרו קשר
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
