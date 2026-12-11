"use client";

import Image from "next/image";
import Link from "next/link";
import { FiGlobe } from "react-icons/fi";
import type { SupportedLocale } from "@/features/i18n/i18nConfig";
import { LandingCopy } from "./landingCopy";

interface LandingNavbarProps {
  locale: string;
  copy: LandingCopy;
}

export default function LandingNavbar({ locale, copy }: LandingNavbarProps) {
  const nextLocale: SupportedLocale =
    locale === "en" ? "ar" : locale === "ar" ? "en" : "en";
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-[#102A50]/75 backdrop-blur-md">
      <div className="relative mx-auto flex h-18 w-full max-w-[1380px] items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          aria-label="Blue Horizon home"
          className="absolute start-2 sm:start-4 lg:start-8 relative h-12 w-40 sm:h-14 sm:w-48"
        >
          <Image
            src="/logo-white.png"
            alt="Blue Horizon"
            fill
            priority
            className="object-contain object-center"
          />
        </Link>

        <div
          className="absolute end-2 sm:end-4 lg:end-8 flex items-center gap-2"
        >
          <Link
            href={`/${nextLocale}/landing`}
            className="flex h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <FiGlobe className="h-4 w-4" />
            <span>{nextLocale === "ar" ? "العربية" : "English"}</span>
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="hidden h-10 items-center rounded-full bg-[#B8963E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#D4A843] sm:flex"
          >
            {copy.navCta}
          </Link>
        </div>
      </div>
    </header>
  );
}
