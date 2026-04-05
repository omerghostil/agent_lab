"use client";

import Image from "next/image";
import { Navbar } from "./navbar";
import { GhostAmbient } from "./ghost-ambient";
import { TooltipProvider } from "@/components/ui/tooltip";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <TooltipProvider>
      <div className="flex flex-col min-h-screen">
        <GhostAmbient />
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200 py-8 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/ghost-icon.png"
                alt="Ghost"
                width={20}
                height={20}
                className="rounded-sm grayscale opacity-40"
              />
              <span className="text-xs font-bold tracking-[0.15em] text-neutral-300 uppercase">
                Ghost
              </span>
            </div>
            <span className="text-xs text-neutral-300">כל הזכויות שמורות © 2026</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
