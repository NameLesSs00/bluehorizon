"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import LanguageDropdown from "@/components/UserComp/Common/LanguageDropdown";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useTranslation } from "@/features/i18n/useTranslation";

export default function LandingNavbar() {
  const { t, locale, direction } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#featured", label: t("landing.nav.featured", "Featured") },
    { href: "#catalogue", label: t("landing.nav.catalogue", "Catalogue") },
    { href: "#about", label: t("landing.nav.about", "About") },
    { href: "#reviews", label: t("landing.nav.reviews", "Reviews") },
  ];

  const whatsappMessage =
    locale === "ar"
      ? "مرحباً، أرغب في معرفة المزيد عن عروض عقارات الغردقة المتاحة."
      : "Hello, I would like to learn more about your current Hurghada property offers.";

  function handleLogoClick() {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header
      dir={direction}
      className="sticky top-0 z-40 w-full border-b border-[#E2E8F3] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[70px] sm:h-[76px] xl:h-[88px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label={locale === "ar" ? "العودة إلى الأعلى" : "Back to top"}
          className="flex shrink-0 cursor-pointer items-center focus:outline-none"
        >
          <div className="relative h-[52px] w-[172px] sm:h-[60px] sm:w-[200px] xl:h-[72px] xl:w-[216px] 2xl:w-[240px]">
            <Image
              src="/logo.svg"
              alt="Blue Horizon"
              fill
              priority
              style={{
                filter: "drop-shadow(0 3px 6px rgba(27, 58, 107, 0.24))",
              }}
              className="object-contain object-center transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#202326] transition-colors hover:text-[#2B5FA6]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageDropdown allowedLocales={["en", "ar"]} />

          <div className="hidden sm:block">
            <TrackedWhatsAppButton
              placement="landing_navbar"
              label={t("landing.common.whatsapp", "WhatsApp")}
              prefilledMessage={whatsappMessage}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#25D366] px-4 text-[13px] font-semibold text-white transition-all hover:bg-[#20BA5A]"
              iconClassName="h-4 w-4 shrink-0"
            />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D0D9EA] text-[#1B3A6B] lg:hidden"
          >
            {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E2E8F3] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-[14px] font-medium text-[#202326] hover:bg-[#F9F7F4]"
              >
                {item.label}
              </a>
            ))}
            <TrackedWhatsAppButton
              placement="landing_navbar_mobile"
              label={t("landing.common.chatWhatsapp", "Chat on WhatsApp")}
              prefilledMessage={whatsappMessage}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[14px] font-semibold text-white"
            />
          </div>
        </div>
      )}
    </header>
  );
}
