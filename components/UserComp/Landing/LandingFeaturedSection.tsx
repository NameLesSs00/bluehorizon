"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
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
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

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
    const items = (projectsData?.items ?? [])
      .filter((project) => project.isLandingPage === true)
      .sort(
        (a, b) =>
          (a.displayOrder ?? Number.MAX_SAFE_INTEGER) -
          (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
      );
    return items.map((project) => ({
      project,
      segment: classifyProjectSegment(project),
    }));
  }, [projectsData?.items]);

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
          <div className="mt-8 flex flex-wrap gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[440px] w-full animate-pulse rounded-[20px] bg-[#E2E8F3] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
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
          <div className="mt-8 flex flex-wrap items-stretch gap-6">
            {displayedProjects.map(({ project, segment }, idx) => (
              <motion.div
                key={project.id}
                custom={idx}
                variants={cardGridItemVariants}
                initial="hidden"
                animate="visible"
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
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
