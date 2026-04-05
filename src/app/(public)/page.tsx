"use client";

import { LandingNavbar } from "@/components/landing/landing-navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturesSection } from "@/components/landing/features-section";
import { AgentsShowcase } from "@/components/landing/agents-showcase";
import { DeveloperSection } from "@/components/landing/developer-section";
import { CtaSection } from "@/components/landing/cta-section";
import { LandingFooter } from "@/components/landing/landing-footer";
import { GhostAmbient } from "@/components/layout/ghost-ambient";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <GhostAmbient />
      <LandingNavbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <FeaturesSection />
        <AgentsShowcase />
        <DeveloperSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
