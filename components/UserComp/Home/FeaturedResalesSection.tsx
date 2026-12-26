"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { PiBuildingsLight, PiKeyReturnLight } from "react-icons/pi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { usePublicResalesQuery } from "@/features/resales/useResalesQueries";
import {
  cardGridItemVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/shared/utils/motionPresets";
import HomeEmptyState from "./HomeEmptyState";
import HomeResaleCard from "./HomeResaleCard";
import HomeSectionBgIcon from "./HomeSectionBgIcon";

export default function FeaturedResalesSection() {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.14 });

  const { data, isLoading } = usePublicResalesQuery({
    Language: locale,
    Currency: currentCurrency,
    IsActive: true,
    PageNumber: 1,
    PageSize: 4,
  });

  const displayUnits = (data?.items || []).slice(0, 4);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#F0F3FA] py-10 sm:py-12 lg:py-14"
    >
      <HomeSectionBgIcon leftIcon={PiBuildingsLight} rightIcon={PiKeyReturnLight} />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <motion.header
          variants={headerContainerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-8 sm:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <motion.p
              variants={headerItemVariants}
              className="text-[11px] font-bold uppercase leading-none tracking-[0.12em] text-[#B8963E]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t("home.featuredResales.eyebrow", "READY TO MOVE IN")}
            </motion.p>
            <motion.h2
              variants={headerItemVariants}
              className="mt-2 text-[24px] sm:text-[30px] lg:text-[38px] font-semibold leading-[1.18] tracking-[-0.03em] text-[#202326]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {t("home.featuredResales.heading", "Resale Properties")}
            </motion.h2>
            <motion.p
              variants={headerItemVariants}
              className="mt-3 text-[15px] font-normal leading-[1.6] text-[#65706B]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t(
                "home.featuredResales.subtitle",
                "Verified resale apartments and villas inside premier Hurghada compounds at competitive prices."
              )}
            </motion.p>
          </div>

          <motion.div
            variants={headerItemVariants}
            className="self-start md:self-end shrink-0"
          >
            <Link
              href={`/${locale}/projects`}
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#2B5FA6] transition-opacity hover:opacity-80"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <span>
                {t("home.featuredResales.browseAll", "Browse all compounds")}
              </span>
              <Image
                src="/HomePage/FeaturedProjects/link.svg"
                alt=""
                width={9}
                height={9}
                className={`h-[9px] w-[9px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  direction === "rtl"
                    ? "scale-x-[-1] group-hover:-translate-x-0.5"
                    : "group-hover:translate-x-0.5"
                }`}
              />
            </Link>
          </motion.div>
        </motion.header>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[420px] w-full animate-pulse rounded-[20px] bg-[#E5ECF6]"
              />
            ))}
          </div>
        ) : displayUnits.length === 0 ? (
          <HomeEmptyState
            illustrationSrc="/HomePage/chalet.svg"
            message={t(
              "home.featuredResales.noUnitsFound",
              "No resale properties available at this time."
            )}
            surfaceClassName="bg-white"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayUnits.map((unit, idx) => (
              <motion.div
                key={unit.id}
                custom={idx}
                variants={cardGridItemVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              >
                <HomeResaleCard unit={unit} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
