"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiSend, FiX } from "react-icons/fi";
import { toast } from "sonner";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { ProjectItem } from "@/models/project";
import LandingLeadFields from "./LandingLeadFields";
import { PriceSegment } from "./landingProjectHelpers";

interface ProjectEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectItem | null;
  segment: PriceSegment;
}

export default function ProjectEnquiryModal({
  isOpen,
  onClose,
  project,
  segment,
}: ProjectEnquiryModalProps) {
  const { t, locale, direction } = useTranslation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const leadMutation = useLandingLeadMutation(() => {
    setName("");
    setPhone("");
    setBudget("");
    setTimeframe("");
    setNotes("");
    onClose();
  });

  if (!isOpen || !project) return null;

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
      projectName: `${project?.name ?? ""} (${segment})`,
      sourceSection: "featured_project_modal",
      locale,
    });
  }

  const whatsappMsg =
    locale === "ar"
      ? `مرحباً، أرغب في معرفة تفاصيل الأسعار وخطط السداد لمشروع ${project.name}.`
      : `Hello, please send me prices and payment plans for ${project.name}.`;

  return (
    <div
      dir={direction}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3A6B]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 end-5 rounded-full p-2 text-[#65706B] hover:bg-[#F9F7F4] hover:text-[#202326]"
        >
          <FiX className="h-5 w-5" />
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B8963E]">
          {t("landing.modal.eyebrow", "PROJECT ENQUIRY")}
        </p>
        <h3
          className="mt-1 text-[22px] font-bold text-[#202326]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {project.name}
        </h3>
        <p className="mt-1 text-[13px] text-[#65706B]">
          {t(
            "landing.modal.subtitle",
            "Receive the latest unit availability, floor plans, and installment schedule."
          )}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
          />

          <button
            type="submit"
            disabled={leadMutation.isPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:opacity-60"
          >
            <FiSend className="h-4 w-4" />
            <span>
              {leadMutation.isPending
                ? t("landing.common.submitting", "Sending...")
                : t("landing.modal.submit", "Request Payment Plan")}
            </span>
          </button>
        </form>

        <div className="mt-4 border-t border-[#E2E8F3] pt-4 text-center">
          <TrackedWhatsAppButton
            placement="project_enquiry_modal"
            projectName={project.name}
            label={t("landing.common.chatWhatsapp", "Chat on WhatsApp")}
            prefilledMessage={whatsappMsg}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#20BA5A]"
          />
        </div>
      </div>
    </div>
  );
}
