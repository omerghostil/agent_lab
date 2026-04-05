"use client";

import { motion } from "framer-motion";

interface WizardStepLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  stepIcon?: React.ReactNode;
}

export function WizardStepLayout({
  title,
  description,
  children,
  stepIcon,
}: WizardStepLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          {stepIcon && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center text-white"
            >
              {stepIcon}
            </motion.div>
          )}
          <div>
            <h2 className="text-xl font-bold tracking-tight text-neutral-950">
              {title}
            </h2>
            <p className="text-sm text-neutral-500 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-100 pt-6">{children}</div>
    </div>
  );
}
