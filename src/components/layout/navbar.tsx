"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

const NAV_ITEMS = [
  { href: "/dashboard", label: "דשבורד" },
  { href: "/agents", label: "סטודיו סוכנים" },
  { href: "/playground", label: "Playground" },
  { href: "/chats", label: "מרכז צ'אטים" },
  { href: "/compare", label: "השוואה" },
  { href: "/memory", label: "זיכרון" },
  { href: "/runs", label: "ריצות" },
  { href: "/analytics", label: "אנליטיקס" },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <>
      <header className="border-b border-neutral-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image
              src="/ghost-icon.png"
              alt="Ghost"
              width={34}
              height={34}
              className="rounded-lg sm:w-[38px] sm:h-[38px]"
            />
            <span className="text-sm font-bold tracking-[0.15em] text-neutral-950 uppercase hidden sm:inline">
              Agent Lab
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm transition-colors",
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-neutral-950 font-bold"
                    : "text-neutral-500 hover:text-neutral-950"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLogout}
              className="hidden md:flex w-9 h-9 items-center justify-center rounded-full hover:bg-neutral-100 active:scale-95 transition-all"
              aria-label="יציאה"
              title="יציאה"
            >
              <LogOut className="w-4 h-4 text-neutral-400" />
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 active:scale-95 transition-all"
              aria-label="תפריט"
            >
              <Menu className="w-5 h-5 text-neutral-700" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            className="absolute top-0 right-0 h-full w-[280px] max-w-[85vw] bg-white shadow-2xl"
            style={{ animation: "slide-in-right 0.25s ease-out" }}
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-neutral-100">
              <span className="text-sm font-bold">Ghost Agent Lab</span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 active:scale-95 transition-all"
                aria-label="סגור"
              >
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            <div className="py-2">
              <div className="px-5 py-1 text-[10px] uppercase tracking-[0.15em] text-neutral-400 font-bold">
                ניווט
              </div>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    "block px-5 py-3.5 text-sm transition-colors",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "text-neutral-950 font-bold bg-neutral-50"
                      : "text-neutral-700 hover:bg-neutral-50 active:bg-neutral-100"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-neutral-100 mt-2 pt-2">
                <button
                  onClick={() => { setDrawerOpen(false); handleLogout(); }}
                  className="block w-full text-start px-5 py-3.5 text-sm text-neutral-500 hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
                >
                  יציאה
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
