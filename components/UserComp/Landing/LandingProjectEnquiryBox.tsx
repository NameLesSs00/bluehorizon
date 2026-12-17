"use client";

import { FormEvent, useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "sonner";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { ProjectItem } from "@/models/project";
import LandingLeadFields from "./LandingLeadFields";
import { PriceSegment } from "./landingProjectHelpers";

interface LandingProjectEnquiryBoxProps {
  project: ProjectItem;
  segment: PriceSegment;
}

export default function LandingProjectEnquiryBox({
  project,
  segment,
}: LandingProjectEnquiryBoxProps) {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const leadMutation = useLandingLeadMutation(() => {
    setName("");
    setPhone("");
    setBudget("");
    setTimeframe("");
    setNotes("");
    setSubmitted(true);
  });

  const whatsappMsg = isAr
    ? `مرحباً، أرغب في معرفة تفاصيل الأسعار وخطط السداد لمشروع ${project.name}.`
    : `Hello, please send me full details, unit availability, and payment plans for ${project.name}.`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error(
        t(
          "landing.common.namePhoneRequired",
          "Please enter your name and phone / WhatsApp number."
        )
      );
      return;
    }

    leadMutation.mutate({
      name,
      phone,
      budget: budget || undefined,
      timeframe: timeframe || undefined,
      notes: notes || undefined,
      projectName: `${project.name} (${segment})`,
      sourceSection: "project_details_modal",
      locale,
    });
  }

  return (
    <div className="sticky top-[104px] rounded-[20px] border border-[#D9E2EE] bg-[#F9F7F4] p-5 shadow-xs sm:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B8963E]">
        {t("landing.modal.eyebrow", "PROJECT ENQUIRY")}
      </p>
      <h4
        className="mt-1 text-[19px] font-bold text-[#202326]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {t(
          "landing.detailsModal.enquireHeading",
          isAr ? "اطلب الأسعار وخطط السداد" : "Get Prices & Payment Plan"
        )}
      </h4>
      <p className="mt-1 text-[12.5px] text-[#65706B]">
        {t(
          "landing.modal.subtitle",
          "Receive the latest unit availability, floor plans, and installment schedule."
        )}
      </p>

      {submitted ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
          <p className="text-[14px] font-semibold text-emerald-800">
            {t("landing.common.thankYouTitle", "Thank you! Request received.")}
          </p>
          <p className="mt-1 text-[12.5px] text-emerald-700">
            {t(
              "landing.common.thankYouDesc",
              "An advisor will reach out shortly with tailored options."
            )}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2.5 text-[12px] font-semibold text-[#1B3A6B] underline"
          >
            {t("landing.common.sendAnother", "Send another enquiry")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <LandingLeadFields
            name={name}
            phone={phone}
            onNameChange={setName}
            onPhoneChange={setPhone}
            budget={budget}
            onBudgetChange={setBudget}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
            notes={notes}
            onNotesChange={setNotes}
            surfaceClassName="bg-white"
          />

          <button
            type="submit"
            disabled={leadMutation.isPending}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:opacity-60"
          >
            <FiSend className="h-4 w-4" />
            <span>
              {leadMutation.isPending
                ? t("landing.common.submitting", "Sending...")
                : t("landing.modal.submit", "Request Payment Plan")}
            </span>
          </button>
        </form>
      )}

      <div className="mt-4 border-t border-[#E2E8F3] pt-4">
        <TrackedWhatsAppButton
          placement="project_details_modal"
          projectName={project.name}
          label={t("landing.common.chatWhatsapp", "Chat on WhatsApp")}
          prefilledMessage={whatsappMsg}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#20BA5A]"
        />
      </div>
    </div>
  );
}
