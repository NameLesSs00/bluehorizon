"use server";

import {
  buildExtendedCrmBody,
  buildMinimalCrmBody,
  CrmLeadWebhookPayload,
} from "./crmPayloadBuilder";

export type { CrmLeadWebhookPayload };

export interface CrmForwardResult {
  forwarded: boolean;
  error?: string;
}

async function postToWebhook(
  webhookUrl: string,
  body: Record<string, string>
): Promise<{ ok: boolean; status: number; message?: string }> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => null)) as {
    status?: boolean;
    code?: number;
    message?: string;
  } | null;

  return {
    ok: response.ok && (!data || data.status !== false),
    status: response.status,
    message: data?.message,
  };
}

export async function forwardLeadToCrm(
  payload: CrmLeadWebhookPayload
): Promise<CrmForwardResult> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return { forwarded: false, error: "CRM_WEBHOOK_URL is not configured." };
  }

  try {
    const extendedAttempt = await postToWebhook(
      webhookUrl,
      buildExtendedCrmBody(payload)
    );
    if (extendedAttempt.ok) {
      return { forwarded: true };
    }

    const minimalAttempt = await postToWebhook(
      webhookUrl,
      buildMinimalCrmBody(payload)
    );
    if (minimalAttempt.ok) {
      return { forwarded: true };
    }

    return {
      forwarded: false,
      error:
        minimalAttempt.message ||
        extendedAttempt.message ||
        `CRM returned status ${minimalAttempt.status}`,
    };
  } catch (err) {
    return {
      forwarded: false,
      error: err instanceof Error ? err.message : "Failed to reach CRM",
    };
  }
}
