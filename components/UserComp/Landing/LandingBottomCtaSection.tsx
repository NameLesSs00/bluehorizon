"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FiArrowUp, FiSend } from "react-icons/fi";
import { toast } from "sonner";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";
import LandingLeadFields from "./LandingLeadFields";

export default function LandingBottomCtaSection() {
  const { t, locale, direction } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const leadMutation = useLandingLeadMutation(() => {
    setName("");
    setPhone("");
    setBudget("");
    setTimeframe("");
    setNotes("");
    setSent(true);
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
      sourceSection: "bottom_callback_form",
      locale,
    });
  }

  const whatsappMsg =
    locale === "ar"
      ? "مرحباً، أرغب في التحدث مع مستشار عقاري حول شراء عقار في الغردقة."
      : "Hello, I would like to speak with a Blue Horizon advisor about buying in Hurghada.";

  return (
    <section ref={ref} dir={direction} className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="rounded-[24px] bg-[#1B3A6B] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E2C275]">
                {t("landing.bottomCta.eyebrow", "READY TO INVEST?")}
              </p>
              <h2
                className="mt-2 text-[24px] font-bold leading-tight sm:text-[34px]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {t(
                  "landing.bottomCta.heading",
                  "Speak Directly With Our Hurghada Sales Team"
                )}
              </h2>
              <p className="mt-3 max-w-lg text-[14px] text-white/85 sm:text-[15px]">
                {t(
                  "landing.bottomCta.subtitle",
                  "Request a callback or message us directly on WhatsApp for up-to-date availability and floor plans."
                )}
              </p>

              <div className="mt-6">
                <TrackedWhatsAppButton
                  placement="bottom_cta_section"
                  label={t("landing.common.chatWhatsapp", "Chat on WhatsApp")}
                  prefilledMessage={whatsappMsg}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-[14px] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#20BA5A] sm:w-auto"
                />
              </div>
            </div>

            <div className="rounded-[20px] bg-white p-6 text-[#202326] shadow-lg lg:col-span-6">
              {sent ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                  <p className="text-[15px] font-semibold text-emerald-800">
                    {t("landing.common.thankYouTitle", "Thank you! Request received.")}
                  </p>
                  <p className="mt-1 text-[13px] text-emerald-700">
                    {t(
                      "landing.common.thankYouDesc",
                      "An advisor will reach out shortly with tailored options."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-3 text-[12px] font-semibold text-[#1B3A6B] underline"
                  >
                    {t("landing.common.sendAnother", "Send another enquiry")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                    showLabels={false}
                  />

                  <button
                    type="submit"
                    disabled={leadMutation.isPending}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#B8963E] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4A843] disabled:opacity-60"
                  >
                    <FiSend className="h-4 w-4" />
                    <span>
                      {leadMutation.isPending
                        ? t("landing.common.submitting", "Sending...")
                        : t("landing.bottomCta.submit", "Request Callback")}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F3] pt-6 text-[12px] text-[#65706B] sm:flex-row">
          <p className="text-center sm:text-start">
            &copy; {new Date().getFullYear()} Blue Horizon.{" "}
            {t("common.footer.allRightsReserved", "All rights reserved.")}{" "}
            {t("common.footer.poweredBy", "Powered by")}{" "}
            <a
              href="https://tech-gear.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B3A6B] underline underline-offset-2 transition-colors hover:text-[#2B5FA6]"
            >
              Tech Gear Solutions
            </a>
          </p>

          <Link
            href={`/${locale}/landing-page`}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1B3A6B] transition-colors hover:text-[#2B5FA6]"
          >
            <span>
              {locale === "ar"
                ? "العودة لأعلى صفحة الهبوط"
                : "Back to Top of Offers"}
            </span>
            <FiArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
