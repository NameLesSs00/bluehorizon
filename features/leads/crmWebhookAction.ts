"use server";

import { UtmAttribution } from "@/shared/utils/utmTracker";

export interface CrmLeadWebhookPayload {
  name: string;
  phone: string;
  email?: string;
  bestTimeToContact?: string;
  budget?: string;
  timeframe?: string;
  notes?: string;
  projectName?: string;
  sourceSection: string;
  locale: string;
  utm: UtmAttribution;
  submittedAt: string;
}

export interface CrmForwardResult {
  forwarded: boolean;
  error?: string;
}

function buildFullNotes(payload: CrmLeadWebhookPayload): string {
  const utmParts = [
    payload.utm.utm_source ? `utm_source=${payload.utm.utm_source}` : null,
    payload.utm.utm_medium ? `utm_medium=${payload.utm.utm_medium}` : null,
    payload.utm.utm_campaign ? `utm_campaign=${payload.utm.utm_campaign}` : null,
    payload.utm.utm_term ? `utm_term=${payload.utm.utm_term}` : null,
    payload.utm.utm_content ? `utm_content=${payload.utm.utm_content}` : null,
    payload.utm.fbclid ? `fbclid=${payload.utm.fbclid}` : null,
    payload.utm.gclid ? `gclid=${payload.utm.gclid}` : null,
  ].filter(Boolean);

  return [
    payload.notes?.trim() ? `Notes: ${payload.notes.trim()}` : null,
    payload.budget ? `Budget: ${payload.budget}` : null,
    payload.timeframe ? `Timeframe: ${payload.timeframe}` : null,
    payload.bestTimeToContact ? `Best Time: ${payload.bestTimeToContact}` : null,
    payload.projectName ? `Project: ${payload.projectName}` : null,
    `Section: ${payload.sourceSection}`,
    `Lang: ${payload.locale.toUpperCase()}`,
    utmParts.length ? `UTM: ${utmParts.join("&")}` : null,
    payload.utm.landing_page ? `Page: ${payload.utm.landing_page}` : null,
  ]
    .filter(Boolean)
    .join(" | ");
}

export async function forwardLeadToCrm(
  payload: CrmLeadWebhookPayload
): Promise<CrmForwardResult> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return { forwarded: false, error: "CRM_WEBHOOK_URL is not configured." };
  }

  try {
    const webhookBody = {
      full_name: payload.name.trim(),
      mobile: payload.phone.trim(),
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(webhookBody),
    });

    const data = (await response.json().catch(() => null)) as {
      status?: boolean;
      code?: number;
      message?: string;
    } | null;

    if (!response.ok || (data && data.status === false)) {
      return {
        forwarded: false,
        error: data?.message || `CRM returned status ${response.status}`,
      };
    }

    return { forwarded: true };
  } catch (err) {
    return {
      forwarded: false,
      error: err instanceof Error ? err.message : "Failed to reach CRM",
    };
  }
}
