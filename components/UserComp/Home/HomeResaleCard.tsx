"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight, FiMapPin } from "react-icons/fi";
import { TbBath, TbBed, TbRulerMeasure } from "react-icons/tb";
import { getFullResaleMediaUrl } from "@/clientApi/resalesApi";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { PROPERTY_TYPE_LABELS, PropertyType, ResaleItem } from "@/models/resale";
import { toUrlSlug } from "@/shared/utils/slug";

interface HomeResaleCardProps {
  unit: ResaleItem;
}

export default function HomeResaleCard({ unit }: HomeResaleCardProps) {
  const { t, locale, direction } = useTranslation();
  const isRtl = direction === "rtl";
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const [imageError, setImageError] = useState(false);

  const firstImageUrl = unit.imageUrls?.[0]
    ? getFullResaleMediaUrl(unit.imageUrls[0])
    : null;

  const displayImage =
    !imageError && firstImageUrl && firstImageUrl.trim().length > 0
      ? firstImageUrl
      : "/default-fallback.png";

  const typeLabel =
    typeof unit.propertyType === "number"
      ? PROPERTY_TYPE_LABELS[unit.propertyType as PropertyType] ||
        t("home.featuredResales.resaleBadge", "Resale")
      : String(unit.propertyType || "").trim() ||
        t("home.featuredResales.resaleBadge", "Resale");

  const matchedPrice =
    unit.prices?.find(
      (p) => p.currency.toUpperCase() === currentCurrency.toUpperCase()
    ) || unit.prices?.[0];

  const priceText =
    matchedPrice && matchedPrice.price > 0
      ? `${matchedPrice.currency.toUpperCase()} ${Number(matchedPrice.price).toLocaleString("en-US")}`
      : t("home.featuredResales.priceOnRequest", "Price on request");

  const compoundName = unit.projectName || unit.project?.name || null;
  const bedroomsLabel =
    typeof unit.noBedRoom === "number" && unit.noBedRoom > 0
      ? unit.noBedRoom === 1
        ? t("rent.card.bedroomSingle", "1 Bedroom")
        : t("rent.card.bedrooms", "{count} Bedrooms").replace(
            "{count}",
            String(unit.noBedRoom)
          )
      : null;

  const bathroomsLabel =
    typeof unit.noBathRoom === "number" && unit.noBathRoom > 0
      ? unit.noBathRoom === 1
        ? t("rent.card.bathroomSingle", "1 Bathroom")
        : t("rent.card.bathrooms", "{count} Bathrooms").replace(
            "{count}",
            String(unit.noBathRoom)
          )
      : null;

  const areaLabel =
    typeof unit.area === "number" && unit.area > 0
      ? t("rent.card.area", "{size} m²").replace("{size}", String(unit.area))
      : null;

  const unitHref = `/${locale}/units/${toUrlSlug(unit.name, unit.id)}?type=resale`;

  return (
    <Link
      href={unitHref}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#D9E2EE] bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#2B5FA6]/50 hover:shadow-xl cursor-pointer"
    >
      <div>
        <div className="relative h-[195px] sm:h-[210px] w-full overflow-hidden bg-[#F0F3FA]">
          <Image
            src={displayImage}
            alt={unit.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImageError(true)}
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />

          <div className="absolute top-3.5 start-3.5 z-10 flex items-center gap-1.5">
            <span className="rounded-full bg-[#1B3A6B]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              {typeLabel}
            </span>
            <span className="rounded-full bg-[#B8963E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
              {t("home.featuredResales.resaleBadge", "Resale")}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-5.5">
          {compoundName && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#65706B]">
              <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#B8963E]" />
              <span className="truncate">{compoundName}</span>
            </div>
          )}

          <h3
            className="mt-2 min-h-[2.8rem] text-base sm:text-[17px] font-bold leading-snug text-[#202326] line-clamp-2 transition-colors group-hover:text-[#2B5FA6]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {unit.name}
          </h3>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#D9E2EE] pt-3.5 text-xs text-[#65706B]">
            {bedroomsLabel && (
              <div className="flex items-center gap-1">
                <TbBed className="h-4 w-4 text-[#2B5FA6]" />
                <span>{bedroomsLabel}</span>
              </div>
            )}
            {bathroomsLabel && (
              <div className="flex items-center gap-1">
                <TbBath className="h-4 w-4 text-[#2B5FA6]" />
                <span>{bathroomsLabel}</span>
              </div>
            )}
            {areaLabel && (
              <div className="flex items-center gap-1">
                <TbRulerMeasure className="h-4 w-4 text-[#2B5FA6]" />
                <span>{areaLabel}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-[#D9E2EE] bg-[#F0F3FA]/50 p-4 sm:px-5">
        <span
          className="text-base sm:text-lg font-bold text-[#1B3A6B] whitespace-nowrap"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {priceText}
        </span>

        <span className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-[#1B3A6B] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-300 group-hover:bg-[#2B5FA6]">
          <span>{t("home.featuredResales.viewDetails", "View Details")}</span>
          {isRtl ? (
            <FiChevronLeft className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <FiChevronRight className="h-3.5 w-3.5 shrink-0" />
          )}
        </span>
      </div>
    </Link>
  );
}
