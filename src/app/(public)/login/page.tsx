"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    router.replace("/dashboard");
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setHasError(false);

    setTimeout(() => {
      const isValid = login(email, password);
      if (isValid) {
        router.push("/dashboard");
      } else {
        setHasError(true);
        setIsSubmitting(false);
      }
    }, 600);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-white relative overflow-hidden">
      <div className="dot-grid-dark absolute inset-0 opacity-40" />

      <div className="relative z-10 w-full max-w-sm mx-auto px-6">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Image
              src="/ghost-icon.png"
              alt="Ghost"
              width={48}
              height={48}
              className="rounded-xl"
            />
            <span className="text-lg font-bold tracking-[0.15em] uppercase">
              Agent Lab
            </span>
          </div>
          <p className="text-neutral-500 text-sm">
            התחבר כדי לגשת לממשק הניהול
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-neutral-400 text-xs font-bold uppercase tracking-wider">
              אימייל
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="bg-neutral-900 border-neutral-800 text-white placeholder:text-neutral-600 rounded-xl h-12"
              dir="ltr"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-neutral-400 text-xs font-bold uppercase tracking-wider">
              סיסמה
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-neutral-900 border-neutral-800 text-white placeholder:text-neutral-600 rounded-xl h-12"
              dir="ltr"
              required
            />
          </div>

          {hasError && (
            <p className="text-red-400 text-xs text-center">
              אימייל או סיסמה שגויים
            </p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-neutral-950 hover:bg-neutral-200 rounded-full h-12 text-sm font-bold"
          >
            {isSubmitting ? (
              <span className="animate-pulse">מתחבר...</span>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                כניסה
              </>
            )}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-neutral-500 hover:text-neutral-300 text-xs transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3 h-3" />
            חזרה לדף הראשי
          </Link>
        </div>
      </div>

      <div className="fixed bottom-3 left-3 flex items-center gap-2 opacity-20 select-none">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase">
          Ghost Secure
        </span>
      </div>
    </div>
  );
}
