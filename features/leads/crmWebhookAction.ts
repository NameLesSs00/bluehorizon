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

function parsePhoneForEngaz(rawPhone: string): { code: string; phone: string } {
  const cleaned = rawPhone.trim().replace(/[\s()-]/g, "");
  const plusMatch = cleaned.match(/^(\+\d{1,3})(\d{6,})$/);
  if (plusMatch) {
    return { code: plusMatch[1], phone: plusMatch[2] };
  }
  const digits = cleaned.replace(/[^\d]/g, "");
  if (digits.startsWith("00") && digits.length > 9) {
    return { code: `+${digits.slice(2, 4)}`, phone: digits.slice(4) };
  }
  if (digits.startsWith("20") && digits.length >= 11) {
    return { code: "+20", phone: digits.slice(2) };
  }
  return { code: "+20", phone: digits };
}

function parseEngazTarget(webhookUrl: string): {
  endpoint: string;
  subdomain: string;
} | null {
  try {
    const parsed = new URL(webhookUrl);
    if (!parsed.hostname.includes("engazcrm.net")) return null;

    const subdomain = parsed.hostname.split(".")[0] || "bluehorizon";
    const lpMatch = parsed.pathname.match(/\/lp\/[^/]+\/([^/]+)/i);
    if (lpMatch?.[1]) {
      return {
        endpoint: `https://api.engazcrm.net/api/company2/save/${encodeURIComponent(
          lpMatch[1]
        )}`,
        subdomain,
      };
    }

    if (parsed.pathname.includes("/company2/save/")) {
      return { endpoint: webhookUrl, subdomain };
    }
    return null;
  } catch {
    return null;
  }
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
    const fullNotes = buildFullNotes(payload);
    const engaz = parseEngazTarget(webhookUrl);

    if (engaz) {
      const mobile = parsePhoneForEngaz(payload.phone);

      const bestTimeField = [
        payload.bestTimeToContact?.trim() || null,
        payload.budget ? `Budget: ${payload.budget}` : null,
        payload.notes?.trim() || null,
      ]
        .filter(Boolean)
        .join(" | ");

      const timeframeField = [
        payload.timeframe || null,
        payload.projectName ? `Project: ${payload.projectName}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const engazBody: Record<string, unknown> = {
        full_name: payload.name.trim(),
        mobile,
        client_17920747677511: bestTimeField || fullNotes,
        client_17940550417918: timeframeField,
      };
      if (payload.email?.trim()) {
        engazBody.email = payload.email.trim();
      }

      const response = await fetch(engaz.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: `https://${engaz.subdomain}.engazcrm.net`,
          Referer: `https://${engaz.subdomain}.engazcrm.net/`,
          subdomain: engaz.subdomain,
        },
        body: JSON.stringify(engazBody),
      });

      if (!response.ok) {
        let detail = `CRM returned status ${response.status}`;
        try {
          const errJson = (await response.json()) as {
            message?: string;
            errors?: Record<string, string[]>;
          };
          const firstFieldErr = errJson.errors
            ? Object.values(errJson.errors).flat()[0]
            : undefined;
          if (firstFieldErr || errJson.message) {
            detail = firstFieldErr || errJson.message || detail;
          }
        } catch {
          // Keep status fallback
        }
        return { forwarded: false, error: detail };
      }

      return { forwarded: true };
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, fullNotes }),
    });

    if (!response.ok) {
      return {
        forwarded: false,
        error: `CRM webhook returned status ${response.status}`,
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
