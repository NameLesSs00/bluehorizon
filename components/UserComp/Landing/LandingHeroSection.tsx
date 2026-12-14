"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { getFullImageUrl } from "@/clientApi/blogsApi";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useHeroesQuery } from "@/features/heroes/useHeroesQueries";
import { useTranslation } from "@/features/i18n/useTranslation";
import { PaginatedHeroesData } from "@/models/hero";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";

interface LandingHeroSectionProps {
  initialHeroes?: PaginatedHeroesData;
}

export default function LandingHeroSection({
  initialHeroes,
}: LandingHeroSectionProps) {
  const { t, locale, direction } = useTranslation();
  const isRtl = direction === "rtl";

  const { data: heroesData } = useHeroesQuery(
    { Language: locale, PageNumber: 1, PageSize: 5 },
    initialHeroes
  );
  const firstHero = heroesData?.items?.[0];
  const heroBgSrc = firstHero?.imageUrl
    ? getFullImageUrl(firstHero.imageUrl)
    : "/HomePage/hero/homeImage.jpg";

  const whatsappMsg =
    locale === "ar"
      ? "مرحباً، أرغب في الحصول على أفضل العروض وخطط السداد في الغردقة."
      : "Hello, I would like to receive current Hurghada property offers and payment plans.";

  return (
    <section
      dir={direction}
      className="relative overflow-hidden bg-[#1B3A6B] py-7 sm:py-10 lg:py-12"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <Image
            src={heroBgSrc}
            alt="Blue Horizon Red Sea Properties"
            fill
            priority
            className={`object-cover object-center ${isRtl ? "scale-x-[-1]" : ""}`}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#1B3A6B]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="mx-auto max-w-3xl text-center text-white"
        >
          <h1
            className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {t(
              "landing.hero.heading",
              "Own a Verified Red Sea Property With Flexible Payment Plans"
            )}
          </h1>

          <p
            className="mx-auto mt-3 max-w-2xl text-[14px] leading-[1.6] text-white/90 sm:text-[16px]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t(
              "landing.hero.subtitle",
              "Standard, mid-range, and beachfront luxury developments in Hurghada — curated around your budget and investment goals."
            )}
          </p>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#featured"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B8963E] px-7 py-3 text-[14px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4A843] sm:w-auto"
            >
              <span>{t("landing.hero.ctaFeatured", "Explore Featured Offers")}</span>
              <FiArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </a>

            <TrackedWhatsAppButton
              placement="landing_hero"
              label={t("landing.hero.ctaWhatsapp", "Message Us on WhatsApp")}
              prefilledMessage={whatsappMsg}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-[14px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BA5A] sm:w-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
