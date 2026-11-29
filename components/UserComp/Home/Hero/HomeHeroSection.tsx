"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getFullImageUrl } from "@/clientApi/blogsApi";
import { useHeroesQuery } from "@/features/heroes/useHeroesQueries";
import { useTranslation } from "@/features/i18n/useTranslation";
import { PaginatedHeroesData } from "@/models/hero";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";
import HeroBannerContent from "./HeroBannerContent";
import HeroSearchFilterCard from "./HeroSearchFilterCard";

const SLIDE_INTERVAL_MS = 6000;

interface HomeHeroSectionProps {
  initialHeroes?: PaginatedHeroesData;
}

export default function HomeHeroSection({
  initialHeroes,
}: HomeHeroSectionProps) {
  const { locale, direction } = useTranslation();
  const isRtl = direction === "rtl";
  const heroRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { data: heroesData, isLoading } = useHeroesQuery(
    {
      Language: locale,
      PageNumber: 1,
      PageSize: 20,
    },
    initialHeroes
  );

  const slides = useMemo(
    () =>
      [...(heroesData?.items ?? [])].sort(
        (a, b) => a.displayOrder - b.displayOrder
      ),
    [heroesData?.items]
  );

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides.length > 0 ? slides[safeIndex] : null;
  const activeImageSrc = activeSlide?.imageUrl
    ? getFullImageUrl(activeSlide.imageUrl)
    : "";

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [slides.length, isPaused, safeIndex]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  function handlePrevSlide() {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function handleNextSlide() {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  return (
    <div className="relative w-full">
      {/* Hero Banner Section */}
      <section
        ref={heroRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative flex min-h-[380px] sm:min-h-[480px] lg:min-h-[780px] w-full flex-col justify-center overflow-visible bg-[#1B3A6B]"
      >
        {/* Background Image with Cinematic Settle & Gentle Scroll Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#1B3A6B]">
          {activeSlide && activeImageSrc && (
            <motion.div
              style={{ y: bgY }}
              initial={{ scale: 1.07, opacity: 0.88 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.25, ease: LUXURY_EASE }}
              className="absolute inset-0 will-change-transform"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={`hero-${activeSlide.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeImageSrc}
                    alt={activeSlide.title || "Blue Horizon"}
                    fill
                    priority
                    className={`object-cover object-center ${
                      isRtl ? "scale-x-[-1]" : ""
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {/* Soft deep navy gradient overlay */}
          <div
            className={`absolute inset-0 ${
              isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
            } from-[#1B3A6B] via-[#1B3A6B]/85 sm:via-[#1B3A6B]/80 via-75% sm:via-35% to-transparent`}
          />
        </div>

        {/* Main Content Area */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1360px] px-4 pt-8 pb-14 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-32 lg:pb-44 flex flex-col ${
            isRtl ? "items-end text-right" : "items-start text-left"
          }`}
        >
          {isLoading ? (
            <div className="w-full max-w-2xl space-y-4 animate-pulse">
              <div className="h-4 w-36 rounded-full bg-white/20" />
              <div className="h-12 w-4/5 rounded-xl bg-white/15" />
              <div className="h-12 w-3/5 rounded-xl bg-white/15" />
              <div className="h-5 w-full max-w-lg rounded-lg bg-white/10" />
            </div>
          ) : activeSlide ? (
            <HeroBannerContent
              title={activeSlide.title}
              description={activeSlide.description}
            />
          ) : null}

          {/* Slideshow Controls — inline after content, only when 2+ slides */}
          {slides.length > 1 && (
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous hero slide"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#1B3A6B]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#B8963E]"
              >
                {isRtl ? (
                  <FiChevronRight className="h-4 w-4" />
                ) : (
                  <FiChevronLeft className="h-4 w-4" />
                )}
              </button>

              <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#1B3A6B]/55 px-3 py-1.5 backdrop-blur-xs">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? "w-6 bg-[#D4A843]"
                        : "w-2 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next hero slide"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#1B3A6B]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#B8963E]"
              >
                {isRtl ? (
                  <FiChevronLeft className="h-4 w-4" />
                ) : (
                  <FiChevronRight className="h-4 w-4" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Desktop Floating Search Filter Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.28, ease: LUXURY_EASE }}
          className="hidden lg:block absolute bottom-0 left-0 right-0 z-30 translate-y-1/2 pointer-events-none"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pointer-events-auto">
            <div className="flex justify-start">
              <HeroSearchFilterCard />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Mobile & Tablet Search Filter Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: LUXURY_EASE }}
        className="block lg:hidden relative z-20 mx-auto w-full max-w-[1360px] px-3.5 sm:px-6 -mt-8 sm:-mt-12"
      >
        <HeroSearchFilterCard />
      </motion.div>
    </div>
  );
}
