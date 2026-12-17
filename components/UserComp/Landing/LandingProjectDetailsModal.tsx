"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { FiCalendar, FiCheckCircle, FiMapPin, FiX } from "react-icons/fi";
import { fetchPaymentPlans } from "@/clientApi/paymentPlansApi";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { ProjectItem } from "@/models/project";
import {
  formatDeliveryDate,
  formatDownPayment,
  formatPaymentPlanDuration,
  formatProjectPriceDisplay,
  getPaymentPlanTypeLabel,
  PriceSegment,
} from "./landingProjectHelpers";
import LandingProjectEnquiryBox from "./LandingProjectEnquiryBox";
import LandingProjectGallery from "./LandingProjectGallery";

interface LandingProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectItem | null;
  segment: PriceSegment;
}

export default function LandingProjectDetailsModal({
  isOpen,
  onClose,
  project,
  segment,
}: LandingProjectDetailsModalProps) {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const isAr = locale === "ar";
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, { stiffness: 180, damping: 30, mass: 0.25, restDelta: 0.0005 });

  const updateScrollProgress = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    rawProgress.set(maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  }, [rawProgress]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
    rawProgress.jump(0);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, project?.id, rawProgress]);

  const { data: plansData } = useQuery({
    queryKey: ["payment-plans", "public", project?.id ?? 0],
    queryFn: () =>
      fetchPaymentPlans({
        projectId: project!.id,
        PageNumber: 1,
        PageSize: 20,
      }),
    enabled: isOpen && Boolean(project?.id),
    staleTime: 1000 * 60 * 5,
  });

  if (!isOpen || !project) return null;

  const galleryImages = (project.imageUrls ?? []).map((url) =>
    getFullProjectImageUrl(url)
  );
  const paymentPlans = plansData?.items ?? [];
  const projectTypes = project.projectTypes ?? [];
  const facilities = project.facilities ?? [];
  const deliveryLabel = formatDeliveryDate(project.deliveryDate, isAr);

  const priceDisplay = formatProjectPriceDisplay(
    project,
    currentCurrency,
    t("landing.featured.from", "From"),
    t("landing.featured.priceOnRequest", "Price on request")
  );

  const landingBadgeLabel = isAr
    ? t("landing.featured.exclusiveBadge", "عرض حصري")
    : t("landing.featured.exclusiveBadge", "Exclusive Offer");

  return (
    <div
      dir={direction}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3A6B]/65 p-2.5 backdrop-blur-xs sm:p-4 lg:p-6"
      onClick={onClose}
    >
      <div
        ref={scrollContainerRef}
        data-lenis-prevent
        onScroll={updateScrollProgress}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[94vh] w-[96vw] max-w-6xl overflow-y-auto overscroll-contain rounded-[24px] bg-white shadow-2xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {/* Sticky Header + Smooth GPU Top Left-to-Right Scroll Progress Bar */}
        <div className="sticky top-0 z-20 border-b border-[#E2E8F3] bg-white/95 backdrop-blur-md">
          <div dir="ltr" className="h-1.5 w-full overflow-hidden bg-[#E2E8F3]">
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-[#B8963E] to-[#1B3A6B] will-change-transform"
              style={{ scaleX: smoothProgress }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#65706B]">
                <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#B8963E]" />
                <span className="truncate">
                  {project.locationName || "Hurghada, Red Sea"}
                </span>
              </div>
              <h3
                className="truncate text-[20px] font-bold text-[#202326] sm:text-[26px]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {project.name}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span
                className="hidden rounded-full bg-[#F9F7F4] px-4 py-1.5 text-[15px] font-bold text-[#1B3A6B] sm:inline-flex"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {priceDisplay}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? "إغلاق" : "Close modal"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F3] text-[#65706B] transition-colors hover:bg-[#F9F7F4] hover:text-[#202326]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 p-5 sm:p-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <LandingProjectGallery
              key={project.id}
              images={galleryImages}
              projectName={project.name}
              badgeLabel={landingBadgeLabel}
            />

            <div className="flex flex-wrap items-center gap-2 sm:hidden">
              <span
                className="rounded-full bg-[#F9F7F4] px-3.5 py-1 text-[15px] font-bold text-[#1B3A6B]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {priceDisplay}
              </span>
            </div>

            {(projectTypes.length > 0 || deliveryLabel) && (
              <div className="flex flex-wrap items-center gap-2">
                {projectTypes.map((tp) => (
                  <span
                    key={tp.id}
                    className="rounded-full border border-[#E2E8F3] bg-[#F9F7F4] px-3 py-1 text-[12px] font-semibold text-[#1B3A6B]"
                  >
                    {tp.name}
                  </span>
                ))}
                {deliveryLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F3] bg-white px-3 py-1 text-[12px] font-medium text-[#65706B]">
                    <FiCalendar className="h-3.5 w-3.5 text-[#B8963E]" />
                    <span>
                      {t("landing.detailsModal.delivery", isAr ? "التسليم" : "Delivery")}:{" "}
                      {deliveryLabel}
                    </span>
                  </span>
                )}
              </div>
            )}

            {project.description && (
              <div className="rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4]/60 p-4 sm:p-5">
                <h4
                  className="text-[14px] font-bold uppercase tracking-wider text-[#1B3A6B]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {t("landing.detailsModal.overview", isAr ? "عن المشروع" : "Project Overview")}
                </h4>
                <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-[#4A534E]">
                  {project.description}
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#B8963E]">
                <FiCalendar className="h-4 w-4" />
                <span>
                  {t("landing.detailsModal.paymentPlans", isAr ? "خطط السداد" : "Payment Plans")}
                </span>
              </div>

              {paymentPlans.length > 0 ? (
                <div className="mt-3 space-y-2">
                  {paymentPlans.map((plan) => {
                    const dp = formatDownPayment(plan);
                    return (
                      <div
                        key={plan.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F3] bg-white px-3.5 py-2.5 text-[13px]"
                      >
                        <span className="font-semibold text-[#1B3A6B]">
                          {getPaymentPlanTypeLabel(plan, isAr)}
                          {dp ? ` • ${isAr ? "مقدم" : "Down Payment"} ${dp}` : ""}
                        </span>
                        <span className="font-medium text-[#65706B]">
                          {formatPaymentPlanDuration(plan, isAr)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-2 text-[13px] text-[#65706B]">
                  {t(
                    "landing.featured.paymentPlanBadge",
                    "Flexible developer installment plans available"
                  )}
                </p>
              )}
            </div>

            {facilities.length > 0 && (
              <div>
                <h4
                  className="text-[13px] font-bold uppercase tracking-wider text-[#1B3A6B]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {t(
                    "landing.detailsModal.facilities",
                    isAr ? "المرافق والخدمات" : "Facilities & Amenities"
                  )}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {facilities.map((fac) => (
                    <span
                      key={fac.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F3] bg-white px-3 py-1.5 text-[12px] font-medium text-[#202326]"
                    >
                      <FiCheckCircle className="h-3.5 w-3.5 text-[#B8963E]" />
                      <span>{fac.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <LandingProjectEnquiryBox
              key={project.id}
              project={project}
              segment={segment}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
