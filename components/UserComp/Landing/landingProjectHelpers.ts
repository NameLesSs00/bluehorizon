import { PaymentPlanItem } from "@/models/paymentPlan";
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

export function formatDownPayment(plan: PaymentPlanItem): string {
  const dp = plan.downPayment;
  if (!dp) return "";
  const val = dp.usd ?? dp.eur ?? dp.gbp ?? dp.egp;
  if (!val || val <= 0) return "";
  return `${Number(val).toLocaleString("en-US")}%`;
}

export function formatProjectPriceDisplay(
  project: ProjectItem,
  currentCurrency: string,
  fromLabel: string,
  priceOnRequestLabel: string
): string {
  const matchedPrice =
    project.prices?.find(
      (p) => p.currency?.toUpperCase() === currentCurrency.toUpperCase()
    ) || project.prices?.[0];

  if (!matchedPrice?.minimumPrice) return priceOnRequestLabel;

  const code = (matchedPrice.currency || currentCurrency).toUpperCase();
  const symbol =
    code === "USD" ? "$" : code === "EUR" ? "€" : code === "GBP" ? "£" : `${code} `;
  return `${fromLabel} ${symbol}${Number(matchedPrice.minimumPrice).toLocaleString("en-US")}`;
}

export function formatPaymentPlanDuration(plan: PaymentPlanItem, isAr: boolean): string {
  if (plan.installmentYears) {
    return isAr
      ? `${plan.installmentYears} سنوات`
      : `${plan.installmentYears} ${plan.installmentYears === 1 ? "Year" : "Years"}`;
  }
  if (plan.installmentMonths) {
    return isAr ? `${plan.installmentMonths} شهر` : `${plan.installmentMonths} Months`;
  }
  return isAr ? "تقسيط مرن" : "Flexible";
}

export function getPaymentPlanTypeLabel(plan: PaymentPlanItem, isAr: boolean): string {
  if (plan.paymentType === "Cash") return isAr ? "كاش" : "Cash";
  return isAr ? "تقسيط" : "Installment";
}

export function formatDeliveryDate(rawDate: string | null, isAr: boolean): string {
  if (!rawDate) return "";
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString(isAr ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "short",
  });
}
