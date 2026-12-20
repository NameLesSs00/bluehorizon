"use client";

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_id?: string;
  fbclid?: string;
  gclid?: string;
  referrer?: string;
  landing_page?: string;
  captured_at?: string;
  expires_at?: number;
}

const STORAGE_KEY = "bh_landing_utm_attribution";
const TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days
const UTM_KEYS: Array<keyof UtmAttribution> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "fbclid",
  "gclid",
];

function readStorageRaw(): string | null {
  try {
    return (
      window.localStorage.getItem(STORAGE_KEY) ??
      window.sessionStorage.getItem(STORAGE_KEY)
    );
  } catch {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }
}

function writeStorageRaw(value: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  try {
    window.sessionStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const INDIVIDUAL_SESSION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export function getStoredAttribution(): UtmAttribution {
  if (typeof window === "undefined") return {};
  let parsed: UtmAttribution = {};
  try {
    const raw = readStorageRaw();
    if (raw) {
      const candidate = JSON.parse(raw) as UtmAttribution;
      if (!candidate.expires_at || Date.now() <= candidate.expires_at) {
        parsed = candidate;
      }
    }
  } catch {
    parsed = {};
  }

  try {
    for (const key of INDIVIDUAL_SESSION_KEYS) {
      if (!parsed[key]) {
        const val = window.sessionStorage.getItem(key);
        if (val && val.trim()) {
          parsed[key] = val.trim();
        }
      }
    }
  } catch {
    // Ignore storage access errors
  }

  return parsed;
}

export function captureUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") return {};

  const existing = getStoredAttribution();
  const params = new URLSearchParams(window.location.search);
  const next: UtmAttribution = { ...existing };
  let hasNewParams = false;

  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val && val.trim()) {
      (next as Record<string, string | number | undefined>)[key] = val.trim();
      hasNewParams = true;
    }
  }

  try {
    for (const key of INDIVIDUAL_SESSION_KEYS) {
      const saved = next[key];
      if (saved) {
        window.sessionStorage.setItem(key, saved);
      }
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  if (hasNewParams || !next.landing_page) {
    next.landing_page = window.location.pathname + window.location.search;
    hasNewParams = true;
  }

  if (!next.referrer && document.referrer) {
    next.referrer = document.referrer;
    hasNewParams = true;
  }

  if (hasNewParams || !next.captured_at) {
    next.captured_at = new Date().toISOString();
    next.expires_at = Date.now() + TTL_MS;
    writeStorageRaw(JSON.stringify(next));
  }

  return next;
}

export function buildUtmCustomData(
  attr: UtmAttribution
): Record<string, string> {
  const data: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const val = attr[key];
    if (typeof val === "string" && val.trim()) {
      data[key] = val.trim();
    }
  }
  if (attr.landing_page?.trim()) {
    data.landing_page = attr.landing_page.trim();
  }
  return data;
}

export function getEffectiveFbc(attr?: UtmAttribution): string | undefined {
  if (typeof document !== "undefined") {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith("_fbc="));
    const cookieVal = match
      ? decodeURIComponent(match.split("=")[1] || "").trim()
      : "";
    if (cookieVal) return cookieVal;
  }

  const resolved = attr ?? getStoredAttribution();
  if (!resolved.fbclid) return undefined;
  const ts = resolved.captured_at
    ? Date.parse(resolved.captured_at) || Date.now()
    : Date.now();
  return `fb.1.${ts}.${resolved.fbclid}`;
}

export function formatAttributionSummary(attr: UtmAttribution): string {
  const parts: string[] = [];
  for (const key of UTM_KEYS) {
    const val = attr[key];
    if (typeof val === "string" && val.trim()) {
      parts.push(`${key}=${val.trim()}`);
    }
  }
  return parts.join("&");
}
