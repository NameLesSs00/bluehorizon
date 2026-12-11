"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiMapPin } from "react-icons/fi";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { ProjectItem } from "@/models/project";

export type PriceSegment = "standard" | "mid" | "premium";

export function classifyProjectSegment(item: ProjectItem): PriceSegment {
  const usdPrice =
    item.prices?.find((p) => p.currency?.toUpperCase() === "USD")?.minimumPrice ??
    item.prices?.[0]?.minimumPrice ??
    0;

  if (usdPrice > 0 && usdPrice < 75000) return "standard";
  if (usdPrice >= 75000 && usdPrice <= 150000) return "mid";
  if (usdPrice > 150000) return "premium";
  return item.isFeature ? "premium" : "mid";
}

interface LandingProjectCardProps {
  project: ProjectItem;
  segment: PriceSegment;
  onEnquire: (project: ProjectItem, segment: PriceSegment) => void;
}

export default function LandingProjectCard({
  project,
  segment,
  onEnquire,
}: LandingProjectCardProps) {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const isRtl = direction === "rtl";

  const imageSrc =
    project.imageUrls && project.imageUrls.length > 0
      ? getFullProjectImageUrl(project.imageUrls[0])
      : "/HomePage/hero/homeImage.jpg";

  const matchedPrice =
    project.prices?.find(
      (p) => p.currency?.toUpperCase() === currentCurrency.toUpperCase()
    ) || project.prices?.[0];

  let priceDisplay = t("landing.featured.priceOnRequest", "Price on request");
  if (matchedPrice?.minimumPrice) {
    const code = (matchedPrice.currency || currentCurrency).toUpperCase();
    const symbol =
      code === "USD" ? "$" : code === "EUR" ? "€" : code === "GBP" ? "£" : `${code} `;
    priceDisplay = `${t("landing.featured.from", "From")} ${symbol}${Number(
      matchedPrice.minimumPrice
    ).toLocaleString("en-US")}`;
  }

  const segmentLabel =
    segment === "standard"
      ? t("landing.featured.tiers.standard", "Standard")
      : segment === "mid"
        ? t("landing.featured.tiers.mid", "Mid-Range")
        : t("landing.featured.tiers.premium", "Premium");

  const segmentColors =
    segment === "standard"
      ? "bg-[#E8F1EC] text-[#145C4B]"
      : segment === "mid"
        ? "bg-[#E5ECF6] text-[#1B3A6B]"
        : "bg-[#B8963E] text-white";

  const deliveryYear = project.deliveryDate
    ? new Date(project.deliveryDate).getFullYear()
    : null;

  const advantages: string[] = [];
  if (project.projectTypes?.length) {
    advantages.push(project.projectTypes.map((tp) => tp.name).slice(0, 2).join(" & "));
  }
  if (project.furnitureType === "Fully" || project.furnitureType === 2) {
    advantages.push(t("landing.featured.fullyFurnished", "Fully furnished units"));
  } else if (project.furnitureType === "Semi" || project.furnitureType === 1) {
    advantages.push(t("landing.featured.semiFurnished", "Semi-furnished finishing"));
  }
  if (project.facilities?.length) {
    advantages.push(
      project.facilities
        .slice(0, 2)
        .map((f) => f.name)
        .join(" & ")
    );
  }
  if (deliveryYear && !isNaN(deliveryYear) && advantages.length < 3) {
    advantages.push(
      `${t("landing.featured.delivery", "Delivery")}: ${deliveryYear}`
    );
  }
  while (advantages.length < 3) {
    advantages.push(
      advantages.length === 1
        ? t("landing.featured.installmentHighlight", "0% interest installment plan")
        : t("landing.featured.verifiedTitle", "Verified developer contract")
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E2E8F3] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 w-full overflow-hidden bg-[#F9F7F4]">
        <Image
          src={imageSrc}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-xs ${segmentColors}`}
          >
            {segmentLabel}
          </span>
          {deliveryYear && !isNaN(deliveryYear) && (
            <span className="rounded-full bg-[#1B3A6B]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              {deliveryYear}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#65706B]">
          <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#B8963E]" />
          <span>{project.locationName || "Hurghada, Red Sea"}</span>
        </div>

        <h3
          className="mt-2 text-[20px] font-bold leading-snug text-[#202326]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {project.name}
        </h3>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F3] pb-3.5">
          <span
            className="text-[20px] font-bold text-[#1B3A6B]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {priceDisplay}
          </span>
          <span className="rounded-full bg-[#F9F7F4] px-2.5 py-1 text-[11px] font-semibold text-[#B8963E]">
            {t("landing.featured.paymentPlanBadge", "Flexible Installments")}
          </span>
        </div>

        <ul className="mt-4 flex-1 space-y-2.5">
          {advantages.slice(0, 3).map((adv, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-[13px] text-[#202326]"
            >
              <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2B5FA6]" />
              <span>{adv}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => onEnquire(project, segment)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6]"
          >
            <span>{t("landing.featured.enquireBtn", "Get Payment Plan & Details")}</span>
            <FiArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
          </button>
          <Link
            href={`/${locale}/projects/${project.id}`}
            className="text-center text-[12px] font-semibold text-[#2B5FA6] hover:underline"
          >
            {t("landing.featured.viewFullProject", "View full project page")}
          </Link>
        </div>
      </div>
    </article>
  );
}
