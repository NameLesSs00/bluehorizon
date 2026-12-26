"use client";

import { useMemo } from "react";
import { usePublicSiteSettingsQuery } from "./useKeyValuesQueries";

export const LANDING_BUDGETS_KEY = "landing_purchase_budgets";
export const LANDING_TIMEFRAMES_KEY = "landing_purchase_timeframes";

export const DEFAULT_PURCHASE_BUDGETS: string[] = [
  "Under $50,000",
  "$50,000 - $100,000",
  "$100,000 - $150,000",
  "$150,000 - $250,000",
  "$250,000 - $500,000",
  "$500,000+",
];

export const DEFAULT_PURCHASE_TIMEFRAMES: string[] = [
  "Immediately (1-3 months)",
  "Within 3-6 months",
  "Within 6-12 months",
  "Exploring options",
];

export function parseOptionsList(
  raw: string | undefined,
  fallback: string[]
): string[] {
  if (!raw || !raw.trim()) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const cleaned = parsed
        .map((item) => (typeof item === "string" ? item.trim() : ""))
        .filter(Boolean);
      return cleaned.length > 0 ? cleaned : fallback;
    }
  } catch {
    const split = raw
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
    if (split.length > 0) return split;
  }
  return fallback;
}

export function useLandingFormOptions() {
  const { data, isLoading } = usePublicSiteSettingsQuery();

  const budgets = useMemo(
    () => parseOptionsList(data?.map[LANDING_BUDGETS_KEY], DEFAULT_PURCHASE_BUDGETS),
    [data?.map]
  );

  const timeframes = useMemo(
    () =>
      parseOptionsList(
        data?.map[LANDING_TIMEFRAMES_KEY],
        DEFAULT_PURCHASE_TIMEFRAMES
      ),
    [data?.map]
  );

  return {
    budgets,
    timeframes,
    isLoading,
  };
}
