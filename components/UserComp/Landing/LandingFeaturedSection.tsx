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
import LandingProjectCard, {
  classifyProjectSegment,
  PriceSegment,
} from "./LandingProjectCard";
import ProjectEnquiryModal from "./ProjectEnquiryModal";

type FilterTab = "all" | PriceSegment;

export default function LandingFeaturedSection() {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    segment: PriceSegment;
  } | null>(null);

  const { data: projectsData, isLoading } = usePublicProjectsQuery({
    Language: locale,
    Currency: currentCurrency,
    PageNumber: 1,
    PageSize: 12,
  });

  const segmentedProjects = useMemo(() => {
    const items = projectsData?.items ?? [];
    return items.map((project) => ({
      project,
      segment: classifyProjectSegment(project),
    }));
  }, [projectsData?.items]);

  const displayedProjects = useMemo(() => {
    if (activeTab === "all") {
      const standard = segmentedProjects.find((x) => x.segment === "standard");
      const mid = segmentedProjects.find((x) => x.segment === "mid");
      const premium = segmentedProjects.find((x) => x.segment === "premium");
      const picked = [standard, mid, premium].filter(
        (x): x is { project: ProjectItem; segment: PriceSegment } => Boolean(x)
      );
      if (picked.length >= 3) return picked;
      const usedIds = new Set(picked.map((x) => x.project.id));
      for (const item of segmentedProjects) {
        if (picked.length >= 3) break;
        if (!usedIds.has(item.project.id)) picked.push(item);
      }
      return picked;
    }
    return segmentedProjects
      .filter((x) => x.segment === activeTab)
      .slice(0, 3);
  }, [activeTab, segmentedProjects]);

  const tabs: Array<{ id: FilterTab; label: string }> = [
    { id: "all", label: t("landing.featured.tabs.all", "All Segments") },
    { id: "standard", label: t("landing.featured.tiers.standard", "Standard") },
    { id: "mid", label: t("landing.featured.tiers.mid", "Mid-Range") },
    { id: "premium", label: t("landing.featured.tiers.premium", "Premium") },
  ];

  return (
    <section
      ref={sectionRef}
      id="featured"
      dir={direction}
      className="bg-[#F9F7F4] py-12 sm:py-16 lg:py-20"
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

          <motion.div variants={headerItemVariants} className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-[#1B3A6B] text-white shadow-xs"
                    : "border border-[#D0D9EA] bg-white text-[#202326] hover:bg-[#E5ECF6]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[440px] animate-pulse rounded-[20px] bg-[#E2E8F3]"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.map(({ project, segment }, idx) => (
              <motion.div
                key={`${activeTab}-${project.id}`}
                custom={idx}
                variants={cardGridItemVariants}
                initial="hidden"
                animate="visible"
                className="h-full"
              >
                <LandingProjectCard
                  project={project}
                  segment={segment}
                  onEnquire={(p, seg) =>
                    setSelectedProject({ project: p, segment: seg })
                  }
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ProjectEnquiryModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        project={selectedProject?.project ?? null}
        segment={selectedProject?.segment ?? "mid"}
      />
    </section>
  );
}
