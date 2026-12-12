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

export function useLandingLeadMutation(onSuccessCallback?: () => void) {
  return useMutation({
    mutationFn: async (input: LandingLeadInput) => {
      const utm = getStoredAttribution();
      const firstName = input.name.trim().split(/\s+/)[0] || input.name.trim();

      const result = await forwardLeadToCrm({
        name: input.name.trim(),
        phone: input.phone.trim(),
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

      return { input, firstName };
    },
    onSuccess: ({ input, firstName }) => {
      trackLeadSubmission({
        sourceSection: input.sourceSection,
        projectName: input.projectName,
        budget: input.budget,
        timeframe: input.timeframe,
        phone: input.phone.trim(),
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
