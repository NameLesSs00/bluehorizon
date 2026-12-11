"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiPhone, FiSend, FiUser, FiX } from "react-icons/fi";
import { toast } from "sonner";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { ProjectItem } from "@/models/project";
import { PriceSegment } from "./LandingProjectCard";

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
  const [timeframe, setTimeframe] = useState("");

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
    setTimeframe("");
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
      timeframe: timeframe || undefined,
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
          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#202326]">
              {t("landing.common.nameLabel", "Your Name *")}
            </label>
            <div className="relative">
              <FiUser className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("landing.common.namePlaceholder", "Full name")}
                className="w-full rounded-xl border border-[#D0D9EA] bg-[#F9F7F4] py-2.5 ps-10 pe-3.5 text-[14px] outline-none focus:border-[#2B5FA6] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#202326]">
              {t("landing.common.phoneLabel", "Phone / WhatsApp *")}
            </label>
            <div className="relative">
              <FiPhone className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 / +44 / +49 ..."
                className="w-full rounded-xl border border-[#D0D9EA] bg-[#F9F7F4] py-2.5 ps-10 pe-3.5 text-[14px] outline-none focus:border-[#2B5FA6] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[#202326]">
              {t("landing.common.timeframeLabel", "Expected Purchase Timeframe")}
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="w-full rounded-xl border border-[#D0D9EA] bg-[#F9F7F4] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#2B5FA6] focus:bg-white"
            >
              <option value="">
                {t("landing.common.selectTimeframe", "Select timeframe")}
              </option>
              <option value="Immediately (1-3 months)">
                {t("landing.timeframes.immediate", "Immediately (1–3 months)")}
              </option>
              <option value="Within 3-6 months">
                {t("landing.timeframes.months3to6", "Within 3–6 months")}
              </option>
              <option value="Within 6-12 months">
                {t("landing.timeframes.months6to12", "Within 6–12 months")}
              </option>
              <option value="Exploring options">
                {t("landing.timeframes.exploring", "Exploring options")}
              </option>
            </select>
          </div>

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
