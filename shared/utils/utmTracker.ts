"use client";

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  fbclid?: string;
  gclid?: string;
  referrer?: string;
  landing_page?: string;
  captured_at?: string;
}

const STORAGE_KEY = "bh_landing_utm_attribution";
const UTM_KEYS: Array<keyof UtmAttribution> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
];

export function captureUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") return {};

  const existing = getStoredAttribution();
  const params = new URLSearchParams(window.location.search);
  const next: UtmAttribution = { ...existing };
  let hasNewParams = false;

  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val && val.trim()) {
      next[key] = val.trim();
      hasNewParams = true;
    }
  }

  if (!next.landing_page) {
    next.landing_page = window.location.pathname + window.location.search;
    hasNewParams = true;
  }

  if (!next.referrer && document.referrer) {
    next.referrer = document.referrer;
    hasNewParams = true;
  }

  if (hasNewParams || !next.captured_at) {
    next.captured_at = new Date().toISOString();
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  return next;
}

export function getStoredAttribution(): UtmAttribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmAttribution) : {};
  } catch {
    return {};
  }
}

export function formatAttributionSummary(attr: UtmAttribution): string {
  const parts: string[] = [];
  if (attr.utm_source) parts.push(`source=${attr.utm_source}`);
  if (attr.utm_medium) parts.push(`medium=${attr.utm_medium}`);
  if (attr.utm_campaign) parts.push(`campaign=${attr.utm_campaign}`);
  if (attr.utm_term) parts.push(`term=${attr.utm_term}`);
  if (attr.utm_content) parts.push(`content=${attr.utm_content}`);
  if (attr.fbclid) parts.push(`fbclid=${attr.fbclid}`);
  if (attr.gclid) parts.push(`gclid=${attr.gclid}`);
  return parts.join(", ");
}
