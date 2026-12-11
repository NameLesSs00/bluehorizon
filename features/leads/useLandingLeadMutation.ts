"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { createContact } from "@/clientApi/contactsApi";
import { showApiErrorToast } from "@/shared/utils/errorHandler";
import { trackLeadSubmission } from "@/shared/utils/trackingEvents";
import {
  formatAttributionSummary,
  getStoredAttribution,
} from "@/shared/utils/utmTracker";
import { forwardLeadToCrm } from "./crmWebhookAction";

export interface LandingLeadInput {
  name: string;
  phone: string;
  budget?: string;
  timeframe?: string;
  projectName?: string;
  sourceSection: string;
  locale: string;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: "Landing", lastName: "Lead" };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "-" };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}

export function useLandingLeadMutation(onSuccessCallback?: () => void) {
  return useMutation({
    mutationFn: async (input: LandingLeadInput) => {
      const utm = getStoredAttribution();
      const { firstName, lastName } = splitName(input.name);
      const utmSummary = formatAttributionSummary(utm);

      const noteSegments = [
        `Landing Source: ${input.sourceSection}`,
        input.projectName ? `Project: ${input.projectName}` : null,
        input.budget ? `Budget: ${input.budget}` : null,
        input.timeframe ? `Timeframe: ${input.timeframe}` : null,
        `Language: ${input.locale.toUpperCase()}`,
        utmSummary ? `UTM: ${utmSummary}` : null,
      ].filter(Boolean);

      const res = await createContact({
        firstName,
        lastName,
        email: "landing-lead@bluehorizon.local",
        phone: input.phone.trim(),
        type: "BuyUnit",
        hearFrom: utm.utm_source ? "Advertisement" : "Other",
        notes: noteSegments.join(" | "),
      });

      if (!res.success) {
        const errMsg =
          Array.isArray(res.errors) && res.errors.length > 0
            ? res.errors.join(" | ")
            : res.message || "Failed to submit enquiry";
        throw new Error(errMsg);
      }

      void forwardLeadToCrm({
        name: input.name.trim(),
        phone: input.phone.trim(),
        budget: input.budget,
        timeframe: input.timeframe,
        projectName: input.projectName,
        sourceSection: input.sourceSection,
        locale: input.locale,
        utm,
        submittedAt: new Date().toISOString(),
      });

      return { res, input, firstName };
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
      showApiErrorToast(error);
    },
  });
}
