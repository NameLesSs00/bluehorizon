"use client";

import LandingHero from "./LandingHero";
import LandingProperties from "./LandingProperties";
import LandingSupportSections from "./LandingSupportSections";
import { getLandingCopy } from "./landingCopy";
import type { PaginatedHeroesData } from "@/models/hero";

interface LandingPageProps {
  locale: string;
  initialHeroes: PaginatedHeroesData;
}

export default function LandingPage({
  locale,
  initialHeroes,
}: LandingPageProps) {
  const copy = getLandingCopy(locale);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <LandingHero
        locale={locale}
        copy={copy}
        initialHeroes={initialHeroes}
      />
      <LandingProperties locale={locale} copy={copy} />
      <LandingSupportSections locale={locale} copy={copy} />
    </main>
  );
}
