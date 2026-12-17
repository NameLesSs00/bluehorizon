"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { usePublicProjectsQuery } from "@/features/projects/useProjectsQueries";
import { ProjectItem } from "@/models/project";
import {
  cardGridItemVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/shared/utils/motionPresets";
import LandingProjectCard from "./LandingProjectCard";
import LandingProjectDetailsModal from "./LandingProjectDetailsModal";
import { classifyProjectSegment, PriceSegment } from "./landingProjectHelpers";
import ProjectEnquiryModal from "./ProjectEnquiryModal";

export default function LandingFeaturedSection() {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const carouselX = useMotionValue(0);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const [hasMorePrev, setHasMorePrev] = useState(false);
  const [hasMoreNext, setHasMoreNext] = useState(false);
  const dragLeftRef = useRef(0);
  const hasPeekedRef = useRef(false);
  const peekControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const [enquiryTarget, setEnquiryTarget] = useState<{
    project: ProjectItem;
    segment: PriceSegment;
  } | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<{
    project: ProjectItem;
    segment: PriceSegment;
  } | null>(null);

  const { data: projectsData, isLoading } = usePublicProjectsQuery({
    Language: locale,
    Currency: currentCurrency,
    PageNumber: 1,
    PageSize: 100,
    IsLandingPage: true,
  });

  const displayedProjects = useMemo(() => {
    const items = (projectsData?.items ?? []).filter(
      (project) => project.isLandingPage === true
    );
    return items.map((project) => ({
      project,
      segment: classifyProjectSegment(project),
    }));
  }, [projectsData?.items]);

  useMotionValueEvent(carouselX, "change", (latest) => {
    const minLeft = dragLeftRef.current;
    setHasMorePrev(latest < -4);
    setHasMoreNext(minLeft < -4 && latest > minLeft + 4);
  });

  useEffect(() => {
    carouselX.set(0);
    setHasMorePrev(false);
    hasPeekedRef.current = false;
  }, [carouselX, displayedProjects.length]);

  useEffect(() => {
    const viewport = carouselRef.current;
    const track = carouselTrackRef.current;
    if (!viewport || !track) return;

    const updateDragBounds = () => {
      const left = Math.min(0, viewport.clientWidth - track.scrollWidth);
      const clampedX = Math.max(left, Math.min(0, carouselX.get()));
      dragLeftRef.current = left;
      setDragConstraints({ left, right: 0 });
      carouselX.set(clampedX);
      setHasMorePrev(clampedX < -4);
      setHasMoreNext(left < -4 && clampedX > left + 4);
    };

    updateDragBounds();
    const observer = new ResizeObserver(updateDragBounds);
    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, [carouselX, displayedProjects]);

  useEffect(() => {
    if (!inView || isLoading || displayedProjects.length <= 1 || hasPeekedRef.current) return;

    const startTimer = setTimeout(() => {
      const minLeft = dragLeftRef.current;
      const firstCard = carouselTrackRef.current?.firstElementChild;
      if (minLeft >= -4 || !(firstCard instanceof HTMLElement)) return;

      hasPeekedRef.current = true;
      const step = firstCard.getBoundingClientRect().width + 24;
      const peekTarget = Math.max(minLeft, -Math.round(step * 0.45));

      peekControlsRef.current = animate(carouselX, [0, peekTarget, peekTarget, 0], {
        duration: 1.9,
        times: [0, 0.36, 0.54, 1],
        ease: "easeInOut",
      });
    }, 550);

    return () => {
      clearTimeout(startTimer);
    };
  }, [inView, isLoading, displayedProjects.length, carouselX]);

  useEffect(() => {
    return () => {
      peekControlsRef.current?.stop();
    };
  }, []);

  function stopPeekAnimation() {
    peekControlsRef.current?.stop();
    peekControlsRef.current = null;
  }

  function scrollCarousel(direction: -1 | 1) {
    stopPeekAnimation();
    const viewport = carouselRef.current;
    const firstCard = carouselTrackRef.current?.firstElementChild;
    if (!(viewport instanceof HTMLElement) || !(firstCard instanceof HTMLElement)) return;
    const step = firstCard.getBoundingClientRect().width + 24;
    const target = Math.max(
      dragConstraints.left,
      Math.min(0, carouselX.get() - direction * step)
    );
    animate(carouselX, target, { type: "spring", stiffness: 280, damping: 32 });
  }

  return (
    <section
      ref={sectionRef}
      id="featured"
      dir={direction}
      className="bg-[#F9F7F4] pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={headerContainerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <motion.p
              variants={headerItemVariants}
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8963E]"
            >
              {t("landing.featured.eyebrow", "CURATED DEVELOPMENTS")}
            </motion.p>
            <motion.h2
              variants={headerItemVariants}
              className="mt-2 text-[24px] font-bold leading-tight text-[#202326] sm:text-[34px] lg:text-[40px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {t(
                "landing.featured.heading",
                "Featured Properties Across Every Budget"
              )}
            </motion.h2>
            <motion.p
              variants={headerItemVariants}
              className="mt-2.5 text-[14px] text-[#65706B] sm:text-[15px]"
            >
              {t(
                "landing.featured.subtitle",
                "Compare standard, mid-range, and premium Hurghada compounds with transparent starting prices and installment plans."
              )}
            </motion.p>
          </div>
        </motion.div>

        {isLoading ? (
          <div className="mt-8 flex gap-6 overflow-hidden">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[440px] min-w-full animate-pulse rounded-[20px] bg-[#E2E8F3] sm:min-w-[calc(50%-0.75rem)] lg:min-w-[calc(33.333%-1rem)]"
              />
            ))}
          </div>
        ) : displayedProjects.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-[#E2E8F3] bg-white px-6 py-10 text-center text-[14px] text-[#65706B]">
            {t(
              "landing.featured.empty",
              "No projects have been selected for the landing page yet."
            )}
          </p>
        ) : (
          <div className="mt-8">
            {displayedProjects.length > 1 && (
              <div className="mb-4 flex justify-end gap-2" dir="ltr">
                <button
                  type="button"
                  disabled={!hasMorePrev}
                  onClick={() => scrollCarousel(-1)}
                  aria-label={t("landing.featured.previousProjects", "Previous projects")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D0D9EA] bg-white text-[#1B3A6B] transition-colors hover:bg-[#E5ECF6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!hasMoreNext}
                  onClick={() => scrollCarousel(1)}
                  aria-label={t("landing.featured.nextProjects", "Next projects")}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    hasMoreNext
                      ? "border-[#1B3A6B] bg-[#1B3A6B] text-white shadow-sm hover:bg-[#2B5FA6]"
                      : "border-[#D0D9EA] bg-white text-[#1B3A6B] hover:bg-[#E5ECF6]"
                  }`}
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
            <div ref={carouselRef} dir="ltr" className="overflow-hidden pb-3">
              <motion.div
                ref={carouselTrackRef}
                drag="x"
                dragConstraints={dragConstraints}
                dragElastic={0.08}
                dragMomentum={false}
                onPointerDown={stopPeekAnimation}
                style={{ x: carouselX }}
                className="flex w-full cursor-grab gap-6 touch-pan-y select-none active:cursor-grabbing"
              >
                {displayedProjects.map(({ project, segment }, idx) => (
                  <motion.div
                    key={project.id}
                    custom={idx}
                    variants={cardGridItemVariants}
                    initial="hidden"
                    animate="visible"
                    dir={direction}
                    className="w-full shrink-0 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                  >
                    <LandingProjectCard
                      project={project}
                      segment={segment}
                      onEnquire={(p, seg) =>
                        setEnquiryTarget({ project: p, segment: seg })
                      }
                      onViewDetails={(p, seg) =>
                        setDetailsTarget({ project: p, segment: seg })
                      }
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        )}
      </div>

      <ProjectEnquiryModal
        isOpen={Boolean(enquiryTarget)}
        onClose={() => setEnquiryTarget(null)}
        project={enquiryTarget?.project ?? null}
        segment={enquiryTarget?.segment ?? "mid"}
      />

      <LandingProjectDetailsModal
        isOpen={Boolean(detailsTarget)}
        onClose={() => setDetailsTarget(null)}
        project={detailsTarget?.project ?? null}
        segment={detailsTarget?.segment ?? "mid"}
      />
    </section>
  );
}
