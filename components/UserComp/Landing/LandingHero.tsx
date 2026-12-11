"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useSiteSetting } from "@/features/keyValues/useKeyValuesQueries";
import { useHeroesQuery } from "@/features/heroes/useHeroesQueries";
import { usePublicProjectLocationsQuery } from "@/features/projectLocations/useProjectLocationsQueries";
import { getFullLocationMediaUrl } from "@/clientApi/projectLocationsApi";
import type { PaginatedHeroesData } from "@/models/hero";
import LandingNavbar from "./LandingNavbar";
import LandingLeadForm from "./LandingLeadForm";
import type { LandingCopy } from "./landingCopy";

interface LandingHeroProps {
  locale: string;
  copy: LandingCopy;
  initialHeroes: PaginatedHeroesData;
}

export default function LandingHero({
  locale,
  copy,
  initialHeroes,
}: LandingHeroProps) {
  const whatsappUrl = useSiteSetting("whatsapp", "");
  const isRtl = locale === "ar";
  const [activeSlide, setActiveSlide] = useState(0);
  const { data: heroesData } = useHeroesQuery(
    {
      Language: locale,
      PageNumber: 1,
      PageSize: 20,
    },
    initialHeroes
  );
  const { data: areasData } = usePublicProjectLocationsQuery({
    Language: locale,
    PageNumber: 1,
    PageSize: 50,
  });
  const heroSlides = [...(heroesData?.items || [])].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
  const areaImages = (areasData?.items || [])
    .map((area) => {
      const primary =
        area.images?.find((image) => image.isPrimary) || area.images?.[0];
      return primary?.imageUrl
        ? getFullLocationMediaUrl(primary.imageUrl)
        : "";
    })
    .filter(Boolean)
    .slice(0, 3);
  const areaNames = (areasData?.items || [])
    .filter((area) => {
      const primary =
        area.images?.find((image) => image.isPrimary) || area.images?.[0];
      return Boolean(primary?.imageUrl);
    })
    .slice(0, 3)
    .map((area) => area.name);
  const curatedHeroImages = [
    "/HomePage/DreamHome/sectionImage.png",
    "/Areas/AreasSection.jpg",
    "/HomePage/WhyBlueHorizon/Architecture — reference crop.png",
  ];
  const heroImages =
    areaImages.length >= 3
      ? areaImages
      : [...areaImages, ...curatedHeroImages].slice(0, 3);
  const heroImage = heroImages[activeSlide % heroImages.length];

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-[640px] overflow-hidden bg-[#102A50] sm:min-h-[720px] lg:min-h-[680px]">
      <AnimatePresence mode="sync">
        <motion.div
          key={heroImage}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroImage}
            alt={
              areaNames[activeSlide % areaNames.length] ||
              heroSlides[activeSlide % heroSlides.length]?.title ||
              "Blue Horizon Red Sea property"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>
      <div
        className={`absolute inset-0 ${
          isRtl
            ? "bg-gradient-to-l"
            : "bg-gradient-to-r"
        } from-[#102A50] via-[#102A50]/85 to-[#102A50]/15`}
      />
      <LandingNavbar locale={locale} copy={copy} />

      <div className="relative z-10 mx-auto flex min-h-[640px] w-full max-w-[1380px] items-center px-4 pb-7 pt-24 sm:min-h-[720px] sm:px-6 sm:pb-12 lg:min-h-[680px] lg:px-8 lg:pt-24">
        <div className="grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div className={`max-w-[650px] ${isRtl ? "text-right" : "text-left"}`}>
            {copy.eyebrow && (
              <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#F1DDA6] backdrop-blur-md sm:px-4 sm:py-2 sm:text-[11px]">
                {copy.eyebrow}
              </p>
            )}
            <h1
              className="mt-3 max-w-[620px] text-[30px] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:mt-5 sm:text-[52px] lg:text-[64px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.heading}
            </h1>
            <p
              className="mt-3 max-w-[560px] text-[13px] leading-5 text-white/80 sm:mt-5 sm:text-[17px] sm:leading-7"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {copy.description}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row">
              <a
                href="#featured-properties"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#B8963E] px-5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#D4A843] sm:h-12 sm:px-6 sm:text-sm"
              >
                {copy.viewProperties}
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#25D366] sm:h-12 sm:px-6 sm:text-sm ${
                    isRtl ? "flex-row-reverse" : ""
                  }`}
                >
                  <FaWhatsapp className="h-5 w-5" />
                  {copy.whatsapp}
                </a>
              )}
            </div>
          </div>

          <div className="w-full">
            <LandingLeadForm copy={copy} compact source="landing-hero" />
          </div>
        </div>

        {heroImages.length > 1 && (
          <div className="absolute bottom-4 start-4 flex items-center gap-2 sm:bottom-6 sm:start-6 lg:start-8">
            {heroImages.map((imageUrl, index) => (
              <button
                key={imageUrl}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Hero image ${index + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide % heroImages.length === index
                    ? "w-7 bg-[#D4A843]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
