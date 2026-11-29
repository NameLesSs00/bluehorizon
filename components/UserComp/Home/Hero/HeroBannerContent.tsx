"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useTranslation } from "@/features/i18n/useTranslation";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";

interface HeroBannerContentProps {
  title?: string;
  description?: string;
}

export default function HeroBannerContent({
  title,
  description,
}: HeroBannerContentProps) {
  const { t, locale, direction } = useTranslation();
  const isRtl = direction === "rtl";
  const hasDynamicTitle = Boolean(title && title.trim().length > 0);
  const hasDynamicDescription = Boolean(
    description && description.trim().length > 0
  );

  return (
    <div
      dir={direction}
      className={`max-w-2xl text-white ${
        isRtl ? "text-right mr-0 ml-auto" : "text-left ml-0 mr-auto"
      }`}
    >
      {/* Eyebrow Tag */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: LUXURY_EASE }}
        className="flex items-center gap-3"
      >
        <span
          className="text-[13px] font-semibold uppercase tracking-wider text-[#E2C275]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {t("home.hero.eyebrow", "FIND YOUR PLACE")}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: LUXURY_EASE }}
          style={{ transformOrigin: isRtl ? "right" : "left" }}
          className="h-[1.5px] w-14 bg-[#D4A843]"
        />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        key={hasDynamicTitle ? title : "default-heading"}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.1, ease: LUXURY_EASE }}
        className={`mt-3 sm:mt-4 whitespace-pre-line text-[28px] sm:text-5xl lg:text-[54px] font-bold leading-[1.1] sm:leading-[1.05] tracking-[-0.02em] text-white ${
          isRtl ? "text-right" : "text-left"
        }`}
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {hasDynamicTitle ? (
          title
        ) : (
          <>
            {t("home.hero.headingLine1", "Find Your Place.")}
            <br />
            {t("home.hero.headingLine2", "Invest in Your Future.")}
          </>
        )}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        key={hasDynamicDescription ? description : "default-subtitle"}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.68, delay: 0.2, ease: LUXURY_EASE }}
        className={`mt-3.5 sm:mt-5 max-w-xl text-[14px] sm:text-[16px] font-normal leading-[22px] sm:leading-[25px] text-white/90 ${
          isRtl ? "text-right mr-0 ml-auto" : "text-left ml-0 mr-auto"
        }`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {hasDynamicDescription
          ? description
          : t(
              "home.hero.subtitle",
              "Discover exceptional properties, premium developments, and opportunities designed around your lifestyle."
            )}
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.68, delay: 0.3, ease: LUXURY_EASE }}
        className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
      >
        <Link
          href={`/${locale}/second-hand`}
          className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#B8963E] border border-[#D4A843]/40 px-7 py-3.5 sm:px-8 sm:py-4 text-[14px] sm:text-[15px] font-semibold text-white shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#D4A843] hover:shadow-lg text-center"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          <span>{t("home.hero.exploreProperties", "Explore Properties")}</span>
          <FiArrowRight
            className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isRtl
                ? "rotate-180 group-hover:-translate-x-1"
                : "group-hover:translate-x-1"
            }`}
          />
        </Link>

        <Link
          href={`/${locale}/projects`}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#D4A843]/80 bg-white/10 px-7 py-3.5 sm:px-8 sm:py-4 text-[14px] font-semibold text-white backdrop-blur-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#E2C275] hover:bg-[#B8963E]/25 text-center"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {t("home.hero.discoverProjects", "Discover Our Projects")}
        </Link>
      </motion.div>
    </div>
  );
}
