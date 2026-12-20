"use server";

import crypto from "node:crypto";
import { headers } from "next/headers";

export interface MetaCapiEventInput {
  eventName: "Lead" | "Contact" | "WhatsAppClick";
  eventId: string;
  eventSourceUrl?: string;
  phone?: string;
  firstName?: string;
  fbp?: string;
  fbc?: string;
  customData?: Record<string, string | number | undefined>;
}

function sha256Normalized(value?: string): string | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return undefined;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

function normalizePhone(phone?: string): string | undefined {
  if (!phone) return undefined;
  const digits = phone.replace(/[^\d]/g, "");
  return digits.length >= 6 ? sha256Normalized(digits) : undefined;
}

function sanitizeCustomData(
  customData?: Record<string, string | number | undefined>
): Record<string, string | number> | undefined {
  if (!customData) return undefined;
  const cleaned: Record<string, string | number> = {};
  for (const [key, val] of Object.entries(customData)) {
    if (typeof val === "number" && !Number.isNaN(val)) {
      cleaned[key] = val;
    } else if (typeof val === "string" && val.trim()) {
      cleaned[key] = val.trim();
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

export async function sendMetaCapiEvent(
  input: MetaCapiEventInput
): Promise<{ sent: boolean }> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();

  if (!pixelId || !accessToken) {
    return { sent: false };
  }

  try {
    const reqHeaders = await headers();
    const userAgent = reqHeaders.get("user-agent") || undefined;
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0]?.trim()
      : reqHeaders.get("x-real-ip") || undefined;

    const hashedPhone = normalizePhone(input.phone);
    const hashedName = sha256Normalized(input.firstName);
    const cleanedCustomData = sanitizeCustomData(input.customData);
    const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();

    const userData: Record<string, unknown> = {
      ...(clientIp ? { client_ip_address: clientIp } : {}),
      ...(userAgent ? { client_user_agent: userAgent } : {}),
      ...(input.fbp ? { fbp: input.fbp } : {}),
      ...(input.fbc ? { fbc: input.fbc } : {}),
      ...(hashedPhone ? { ph: [hashedPhone] } : {}),
      ...(hashedName ? { fn: [hashedName] } : {}),
    };

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: input.eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: input.eventId,
          action_source: "website",
          ...(input.eventSourceUrl
            ? { event_source_url: input.eventSourceUrl }
            : {}),
          user_data: userData,
          ...(cleanedCustomData ? { custom_data: cleanedCustomData } : {}),
        },
      ],
      ...(testEventCode ? { test_event_code: testEventCode } : {}),
    };

    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
      pixelId
    )}/events?access_token=${encodeURIComponent(accessToken)}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return { sent: res.ok };
  } catch {
    return { sent: false };
  }
}
