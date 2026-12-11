"use client";

import { sendMetaCapiEvent } from "@/features/tracking/metaCapiAction";
import { getStoredAttribution } from "./utmTracker";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getCookieValue(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=")[1] || "") : undefined;
}

function generateEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export interface LeadTrackingPayload {
  sourceSection: string;
  projectName?: string;
  budget?: string;
  timeframe?: string;
  phone?: string;
  firstName?: string;
}

export function trackLeadSubmission(payload: LeadTrackingPayload): void {
  if (typeof window === "undefined") return;

  const eventId = generateEventId();
  const utm = getStoredAttribution();
  const customData: Record<string, string | number | undefined> = {
    content_name: payload.sourceSection,
    content_category: payload.projectName || "General Inquiry",
    ...(payload.budget ? { budget: payload.budget } : {}),
    ...(payload.timeframe ? { timeframe: payload.timeframe } : {}),
    ...(utm.utm_source ? { utm_source: utm.utm_source } : {}),
    ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
  };

  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", customData, { eventID: eventId });
  }

  void sendMetaCapiEvent({
    eventName: "Lead",
    eventId,
    eventSourceUrl: window.location.href,
    phone: payload.phone,
    firstName: payload.firstName,
    fbp: getCookieValue("_fbp"),
    fbc: getCookieValue("_fbc"),
    customData,
  });
}

export function trackWhatsAppClick(
  placement: string,
  projectName?: string
): void {
  if (typeof window === "undefined") return;

  const eventId = generateEventId();
  const utm = getStoredAttribution();
  const customData: Record<string, string | number | undefined> = {
    content_name: placement,
    content_category: projectName || "WhatsApp Consultation",
    ...(utm.utm_source ? { utm_source: utm.utm_source } : {}),
    ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
  };

  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", customData, { eventID: eventId });
    window.fbq("trackCustom", "WhatsAppClick", customData, {
      eventID: `${eventId}_wa`,
    });
  }

  void sendMetaCapiEvent({
    eventName: "Contact",
    eventId,
    eventSourceUrl: window.location.href,
    fbp: getCookieValue("_fbp"),
    fbc: getCookieValue("_fbc"),
    customData,
  });
}
