import { MaintenanceType } from "@/models/resale";

export interface NormalizedUnitImage {
  id?: number;
  url: string;
  isPrimary?: boolean;
}

export interface NormalizedUnitService {
  id: number;
  name: string;
  icon?: string;
}

export interface NormalizedUnitReview {
  id: number;
  fullName: string;
  comment: string;
  rate: number;
  createdAt: string;
}

export interface NormalizedUnitDetails {
  id: number;
  type: "primary" | "resale";
  title: string;
  description: string;
  priceFormatted: string;
  rawPrice?: number;
  currency: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  floorNumber?: number;
  floorName?: string;
  view?: string;
  markerId?: string;
  propertyType?: string;
  projectId?: number;
  projectName?: string;
  projectLocation?: string;
  images: NormalizedUnitImage[];
  services: NormalizedUnitService[];
  reviews?: NormalizedUnitReview[];
  isMaintenance?: boolean;
  maintenanceType?: MaintenanceType | null;
  maintenanceTotalPrice?: number | null;
  maintenanceYearlyPrice?: number | null;
}

export function resolveUnitPrice(
  prices: Array<{ currency: string; price: number }> | undefined,
  currentCurrency: string
) {
  const activeCurr = (currentCurrency || "USD").toUpperCase();
  const matched =
    prices?.find((pr) => pr.currency.toUpperCase() === activeCurr) ||
    prices?.[0];
  const displayCurr = (matched?.currency || activeCurr).toUpperCase();
  const symbol =
    displayCurr === "USD"
      ? "$"
      : displayCurr === "EUR"
        ? "€"
        : displayCurr === "GBP"
          ? "£"
          : `${displayCurr} `;
  const rawPrice = matched?.price;
  const priceFormatted =
    typeof rawPrice === "number" && rawPrice > 0
      ? `${symbol} ${rawPrice.toLocaleString("en-US")}`
      : "Price on request";
  return { rawPrice, displayCurr, priceFormatted };
}

const MAINTENANCE_COPY: Record<
  string,
  { oneTimeLabel: string; yearlyLabel: string; perYear: string }
> = {
  en: {
    oneTimeLabel: "Maintenance (One-Time)",
    yearlyLabel: "Maintenance (Yearly)",
    perYear: "/ year",
  },
  ar: {
    oneTimeLabel: "الصيانة (دفعة واحدة)",
    yearlyLabel: "الصيانة (سنوية)",
    perYear: "/ سنة",
  },
  de: {
    oneTimeLabel: "Wartung (Einmalig)",
    yearlyLabel: "Wartung (Jährlich)",
    perYear: "/ Jahr",
  },
  ru: {
    oneTimeLabel: "Обслуживание (Разово)",
    yearlyLabel: "Обслуживание (Ежегодно)",
    perYear: "/ год",
  },
};

export function formatUnitMaintenance(params: {
  isMaintenance?: boolean;
  maintenanceType?: MaintenanceType | null;
  maintenanceTotalPrice?: number | null;
  maintenanceYearlyPrice?: number | null;
  currency?: string;
  locale?: string;
}): { label: string; value: string } | null {
  if (!params.isMaintenance) return null;

  const copy = MAINTENANCE_COPY[params.locale || "en"] || MAINTENANCE_COPY.en;
  const code = (params.currency || "USD").toUpperCase();
  const prefix =
    code === "USD" ? "$" : code === "EUR" ? "€" : code === "GBP" ? "£" : `${code} `;

  if (
    params.maintenanceType === MaintenanceType.Yearly &&
    typeof params.maintenanceYearlyPrice === "number" &&
    params.maintenanceYearlyPrice > 0
  ) {
    return {
      label: copy.yearlyLabel,
      value: `${prefix}${params.maintenanceYearlyPrice.toLocaleString("en-US")} ${copy.perYear}`,
    };
  }

  if (
    typeof params.maintenanceTotalPrice === "number" &&
    params.maintenanceTotalPrice > 0
  ) {
    return {
      label: copy.oneTimeLabel,
      value: `${prefix}${params.maintenanceTotalPrice.toLocaleString("en-US")}`,
    };
  }

  return null;
}

