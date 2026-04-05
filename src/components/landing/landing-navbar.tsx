"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SECTORS } from "@/lib/use-cases-data";

export function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="border-b border-neutral-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/ghost-icon.png"
              alt="Ghost"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <span className="text-sm font-bold tracking-[0.15em] text-neutral-950 uppercase hidden sm:inline">
              Ghost
            </span>
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "flex items-center gap-1 text-sm transition-colors",
                isOpen
                  ? "text-neutral-950 font-bold"
                  : "text-neutral-500 hover:text-neutral-950"
              )}
            >
              Use Cases
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>

            {isOpen && (
              <div
                className="absolute top-full right-0 mt-2 w-[340px] sm:w-[480px] max-h-[70vh] overflow-y-auto bg-white border border-neutral-200 rounded-2xl shadow-2xl z-[60] p-3"
                style={{ animation: "fade-in-up 0.2s ease-out" }}
              >
                <div className="px-3 py-2 mb-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                    סקטורים
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-1">
                  {SECTORS.map((sector) => {
                    const Icon = sector.icon;
                    return (
                      <Link
                        key={sector.slug}
                        href={`/use-cases/${sector.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-neutral-50 active:bg-neutral-100 transition-colors group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0 group-hover:bg-neutral-200 transition-colors">
                          <Icon className="w-4 h-4 text-neutral-500" strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-neutral-950 truncate">
                            {sector.name}
                          </div>
                          <div className="text-xs text-neutral-400 leading-relaxed line-clamp-1">
                            {sector.tagline}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                <div className="border-t border-neutral-100 mt-2 pt-2 px-3 pb-1">
                  <Link
                    href="/use-cases"
                    onClick={() => setIsOpen(false)}
                    className="text-xs font-bold text-neutral-500 hover:text-neutral-950 transition-colors"
                  >
                    צפה בכל הסקטורים
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <Button
          asChild
          className="bg-neutral-950 text-white rounded-full h-9 px-5 text-xs font-bold hover:bg-neutral-800"
        >
          <Link href="/login">כניסה</Link>
        </Button>
      </div>
    </header>
  );
}
