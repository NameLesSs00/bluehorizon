"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { trackLeadSubmission } from "@/shared/utils/trackingEvents";
import { getStoredAttribution } from "@/shared/utils/utmTracker";
import { forwardLeadToCrm } from "./crmWebhookAction";

export interface LandingLeadInput {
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
}

const PUBLIC_CRM_WEBHOOK_URL = process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL;

function normalizeMobile(raw: string): string {
  return raw.trim().replace(/[\s()-]/g, "");
}

function isValidPhoneForCrm(normalized: string): boolean {
  if (normalized.startsWith("+20")) {
    return /^\+20(10|11|12|15)\d{8}$/.test(normalized);
  }
  if (normalized.startsWith("01")) {
    return /^01(0|1|2|5)\d{8}$/.test(normalized);
  }
  const digits = normalized.replace(/[^\d]/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

async function sendDirectClientWebhook(
  webhookUrl: string,
  input: LandingLeadInput
): Promise<{ forwarded: boolean; error?: string }> {
  const mobile = normalizeMobile(input.phone);
  const webhookBody = {
    full_name: input.name.trim(),
    mobile,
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
    const rawMsg = data?.message || "";
    const friendlyMsg = rawMsg.toLowerCase().includes("can't add lead")
      ? input.locale === "ar"
        ? "تعذر قبول رقم الهاتف. يرجى إدخال رقم هاتف أو واتساب صحيح (مثال: +201000000000)."
        : "Please enter a valid mobile / WhatsApp number (e.g. +201000000000)."
      : rawMsg || `CRM returned status ${response.status}`;
    return {
      forwarded: false,
      error: friendlyMsg,
    };
  }

  return { forwarded: true };
}

export function useLandingLeadMutation(onSuccessCallback?: () => void) {
  return useMutation({
    mutationFn: async (input: LandingLeadInput) => {
      const utm = getStoredAttribution();
      const firstName = input.name.trim().split(/\s+/)[0] || input.name.trim();
      const normalizedPhone = normalizeMobile(input.phone);

      if (!isValidPhoneForCrm(normalizedPhone)) {
        throw new Error(
          input.locale === "ar"
            ? "يرجى إدخال رقم هاتف مصري صحيح (11 رقم مثل 01000000000 أو +201000000000) أو رقم دولي صحيح."
            : "Please enter a valid phone number (e.g. +201000000000 or 01000000000 - Egyptian +20 numbers need 10 digits after +20)."
        );
      }

      const result = PUBLIC_CRM_WEBHOOK_URL
        ? await sendDirectClientWebhook(PUBLIC_CRM_WEBHOOK_URL, {
            ...input,
            phone: normalizedPhone,
          })
        : await forwardLeadToCrm({
            name: input.name.trim(),
            phone: normalizedPhone,
            email: input.email?.trim() || undefined,
            bestTimeToContact: input.bestTimeToContact?.trim() || undefined,
            budget: input.budget || undefined,
            timeframe: input.timeframe || undefined,
            notes: input.notes?.trim() || undefined,
            projectName: input.projectName || undefined,
            sourceSection: input.sourceSection,
            locale: input.locale,
            utm,
            submittedAt: new Date().toISOString(),
          });

      if (!result.forwarded) {
        throw new Error(
          result.error || "Failed to send enquiry to CRM. Please try again."
        );
      }

      return { input, firstName, normalizedPhone };
    },
    onSuccess: ({ input, firstName, normalizedPhone }) => {
      trackLeadSubmission({
        sourceSection: input.sourceSection,
        projectName: input.projectName,
        budget: input.budget,
        timeframe: input.timeframe,
        phone: normalizedPhone,
        firstName,
      });

      toast.success(
        input.locale === "ar"
          ? "تم استلام طلبك بنجاح! سيتواصل معك مستشارنا قريباً."
          : "Enquiry received! Our property advisor will contact you shortly."
      );
      onSuccessCallback?.();
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to submit enquiry. Please try again or message us on WhatsApp."
      );
    },
  });
}
