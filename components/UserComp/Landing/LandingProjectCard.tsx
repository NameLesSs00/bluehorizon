"use client";

import { useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { FiArrowRight, FiCalendar, FiMapPin } from "react-icons/fi";
import { fetchPaymentPlans } from "@/clientApi/paymentPlansApi";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { ProjectItem } from "@/models/project";
import {
  formatDownPayment,
  formatPaymentPlanDuration,
  formatProjectPriceDisplay,
  getPaymentPlanTypeLabel,
  PriceSegment,
} from "./landingProjectHelpers";

interface LandingProjectCardProps {
  project: ProjectItem;
  segment: PriceSegment;
  onEnquire: (project: ProjectItem, segment: PriceSegment) => void;
  onViewDetails: (project: ProjectItem, segment: PriceSegment) => void;
}

export default function LandingProjectCard({
  project,
  segment,
  onEnquire,
  onViewDetails,
}: LandingProjectCardProps) {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const isRtl = direction === "rtl";
  const isAr = locale === "ar";

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const galleryImages =
    project.imageUrls && project.imageUrls.length > 0
      ? project.imageUrls.slice(0, 4).map((url) => getFullProjectImageUrl(url))
      : ["/HomePage/hero/homeImage.jpg"];

  const activeImageSrc = galleryImages[selectedImageIdx] || galleryImages[0];

  const { data: plansData } = useQuery({
    queryKey: ["payment-plans", "public", project.id],
    queryFn: () =>
      fetchPaymentPlans({
        projectId: project.id,
        PageNumber: 1,
        PageSize: 20,
      }),
    enabled: project.id > 0,
    staleTime: 1000 * 60 * 5,
  });

  const paymentPlans = plansData?.items ?? [];

  const priceDisplay = formatProjectPriceDisplay(
    project,
    currentCurrency,
    t("landing.featured.from", "From"),
    t("landing.featured.priceOnRequest", "Price on request")
  );

  const landingBadgeLabel = isAr
    ? t("landing.featured.exclusiveBadge", "عرض حصري")
    : t("landing.featured.exclusiveBadge", "Exclusive Offer");

  const projectTypes = project.projectTypes ?? [];
  const shortDescription = project.description?.trim().replace(/\s+/g, " ") ?? "";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E2E8F3] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F9F7F4]">
        <Image
          src={activeImageSrc}
          alt={project.name}
          fill
          draggable={false}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-2.5">
          <span className="inline-flex items-center rounded-full bg-[#B8963E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
            {landingBadgeLabel}
          </span>
        </div>
      </div>

      {galleryImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2 border-b border-[#E2E8F3] bg-[#F9F7F4] px-3 py-2">
          {galleryImages.map((imgUrl, idx) => (
            <button
              key={`${project.id}-thumb-${idx}`}
              type="button"
              onClick={() => setSelectedImageIdx(idx)}
              aria-label={`View image ${idx + 1} for ${project.name}`}
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg transition-all ${
                selectedImageIdx === idx
                  ? "ring-2 ring-[#B8963E] ring-offset-1"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={imgUrl}
                alt={`${project.name} ${idx + 1}`}
                fill
                sizes="140px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#65706B]">
          <FiMapPin className="h-3 w-3 shrink-0 text-[#B8963E]" />
          <span className="truncate">{project.locationName || "Hurghada, Red Sea"}</span>
        </div>

        <div className="mt-1 flex items-baseline justify-between gap-2 border-b border-[#E2E8F3] pb-2">
          <h3
            className="min-w-0 flex-1 truncate text-[17px] font-bold leading-snug text-[#202326]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {project.name}
          </h3>

          <span
            className="shrink-0 text-[16px] font-bold text-[#1B3A6B]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {priceDisplay}
          </span>
        </div>

        {shortDescription && (
          <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-[#65706B]">
            {shortDescription}
          </p>
        )}

        <div className="mt-2.5 rounded-xl border border-[#E2E8F3] bg-[#F9F7F4] p-2.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#B8963E]">
            <FiCalendar className="h-3 w-3" />
            <span>{isAr ? "خطط السداد" : "Payment Plans"}</span>
          </div>

          {paymentPlans.length > 0 ? (
            <div
              data-lenis-prevent
              className="mt-1.5 max-h-28 space-y-1 overflow-y-auto overscroll-contain pe-0.5"
            >
              {paymentPlans.map((plan) => {
                const dp = formatDownPayment(plan);
                return (
                  <div
                    key={plan.id}
                    className="flex flex-wrap items-center justify-between gap-1 rounded-lg bg-white px-2.5 py-1 text-[11.5px]"
                  >
                    <span className="font-semibold text-[#1B3A6B]">
                      {getPaymentPlanTypeLabel(plan, isAr)}
                      {dp ? ` • ${isAr ? "مقدم" : "Down"} ${dp}` : ""}
                    </span>
                    <span className="font-medium text-[#65706B]">
                      {formatPaymentPlanDuration(plan, isAr)}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-1 text-[11.5px] font-medium text-[#65706B]">
              {t(
                "landing.featured.paymentPlanBadge",
                "Flexible developer installment plans available"
              )}
            </p>
          )}
        </div>

        {projectTypes.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {projectTypes.map((tp) => (
              <span
                key={tp.id}
                className="rounded-full border border-[#E2E8F3] bg-[#F9F7F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B3A6B]"
              >
                {tp.name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-3.5">
          <button
            type="button"
            onClick={() => onEnquire(project, segment)}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#1B3A6B] px-4 py-2 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#2B5FA6]"
          >
            <span>
              {t("landing.featured.enquireBtn", "Get Payment Plan & Details")}
            </span>
            <FiArrowRight className={`h-3.5 w-3.5 ${isRtl ? "rotate-180" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(project, segment)}
            className="inline-flex min-h-[36px] w-full items-center justify-center rounded-xl border border-[#B8963E] bg-[#F9F7F4] px-4 py-1.5 text-[12.5px] font-semibold text-[#1B3A6B] transition-colors hover:bg-[#B8963E] hover:text-white"
          >
            {t("landing.featured.viewProjectDetails", "View Project Details")}
          </button>
        </div>
      </div>
    </article>
  );
}
