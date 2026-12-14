"use client";

import { FormEvent, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FiCheck, FiFileText, FiSend } from "react-icons/fi";
import { toast } from "sonner";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { usePublicProjectsQuery } from "@/features/projects/useProjectsQueries";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";
import LandingLeadFields from "./LandingLeadFields";

export default function CatalogueConversionSection() {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { data: projectsData } = usePublicProjectsQuery({
    Language: locale,
    Currency: currentCurrency,
    IsLandingPage: true,
    PageNumber: 1,
    PageSize: 100,
  });

  const landingItems = (projectsData?.items ?? []).filter(
    (project) => project.isLandingPage === true
  );
  const seenImages = new Set<string>();
  const previewProjects = landingItems
    .filter((project) => {
      const imageUrl = project.imageUrls?.[0];
      if (!imageUrl || seenImages.has(imageUrl)) return false;
      seenImages.add(imageUrl);
      return true;
    })
    .slice(0, 3);
  const totalProjects = landingItems.length;

  const leadMutation = useLandingLeadMutation(() => {
    setName("");
    setPhone("");
    setBudget("");
    setTimeframe("");
    setNotes("");
    setSubmitted(true);
  });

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
      sourceSection: "property_catalogue_form",
      locale,
    });
  }

  const whatsappMsg =
    locale === "ar"
      ? "مرحباً، أرغب في استلام الكتالوج الكامل لعقارات الغردقة."
      : "Hello, please send me the full Blue Horizon Hurghada property catalogue.";

  const highlights = [
    t("landing.catalogue.point1", "Updated developer price lists & unit availability"),
    t("landing.catalogue.point2", "Floor plans, sizes & installment schedules"),
    t("landing.catalogue.point3", "Standard, mid-range & beachfront luxury options"),
  ];

  return (
    <section ref={ref} id="catalogue" dir={direction} className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="overflow-hidden rounded-[24px] border border-[#E2E8F3] bg-[#F9F7F4] shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#1B3A6B] p-6 text-white sm:p-10 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E2C275]">
                  <FiFileText className="h-3.5 w-3.5" />
                  <span>
                    {totalProjects > 0
                      ? locale === "ar"
                        ? `يشمل ${totalProjects}+ مشروعاً موثوقاً`
                        : `INCLUDES ${totalProjects}+ VERIFIED PROJECTS`
                      : t("landing.catalogue.eyebrow", "FULL PROPERTY CATALOGUE")}
                  </span>
                </div>

                <h2
                  className="mt-4 text-[24px] font-bold leading-tight sm:text-[34px]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {t("landing.catalogue.heading", "Looking for more properties?")}
                </h2>

                <p className="mt-3 max-w-lg text-[14px] leading-[1.6] text-white/85 sm:text-[15px]">
                  {t(
                    "landing.catalogue.subtitle",
                    "Leave your contact details or message us on WhatsApp to receive our full property catalogue with updated prices, availability, and payment plans."
                  )}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13px] text-white/95"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B8963E] text-white">
                        <FiCheck className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {previewProjects.length > 0 && (
                <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {previewProjects.map((proj) => {
                    const img = getFullProjectImageUrl(proj.imageUrls[0]);
                    return (
                      <div
                        key={proj.id}
                        className="relative h-20 overflow-hidden rounded-xl border border-white/15 sm:h-24"
                      >
                        <Image
                          src={img}
                          alt={proj.name}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A6B]/85 via-transparent to-transparent" />
                        <p className="absolute inset-x-2 bottom-1.5 truncate text-[10px] font-semibold text-white">
                          {proj.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <p className="text-[16px] font-semibold text-emerald-800">
                    {t("landing.catalogue.sentTitle", "Catalogue request received!")}
                  </p>
                  <p className="mt-1.5 text-[13px] text-emerald-700">
                    {t(
                      "landing.catalogue.sentDesc",
                      "Our team will share the full PDF catalogue with you shortly."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-[12px] font-semibold text-[#1B3A6B] underline"
                  >
                    {t("landing.common.sendAnother", "Send another enquiry")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#E2E8F3] pb-3.5">
                    <h3
                      className="text-[20px] font-bold text-[#202326] sm:text-[22px]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {t("landing.catalogue.formTitle", "Receive the Full Catalogue")}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#65706B]">
                      {t(
                        "landing.catalogue.formHint",
                        "Instant delivery via WhatsApp or direct callback from our advisor."
                      )}
                    </p>
                  </div>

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
                    twoColumnsOnSm
                    surfaceClassName="bg-white"
                  />

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      disabled={leadMutation.isPending}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2B5FA6] disabled:opacity-60"
                    >
                      <FiSend className="h-4 w-4" />
                      <span>
                        {leadMutation.isPending
                          ? t("landing.common.submitting", "Sending...")
                          : t("landing.catalogue.submit", "Send Me the Catalogue")}
                      </span>
                    </button>

                    <TrackedWhatsAppButton
                      placement="catalogue_section"
                      label={t(
                        "landing.catalogue.whatsappCta",
                        "Get Catalogue on WhatsApp"
                      )}
                      prefilledMessage={whatsappMsg}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BA5A]"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
