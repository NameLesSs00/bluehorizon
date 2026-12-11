"use server";

import { UtmAttribution } from "@/shared/utils/utmTracker";

export interface CrmLeadWebhookPayload {
  name: string;
  phone: string;
  budget?: string;
  timeframe?: string;
  projectName?: string;
  sourceSection: string;
  locale: string;
  utm: UtmAttribution;
  submittedAt: string;
}

export async function forwardLeadToCrm(
  payload: CrmLeadWebhookPayload
): Promise<{ forwarded: boolean }> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return { forwarded: false };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    return { forwarded: response.ok };
  } catch {
    return { forwarded: false };
  }
}
