"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiChevronDown, FiSend } from "react-icons/fi";
import { toast } from "sonner";
import { getFullImageUrl } from "@/clientApi/blogsApi";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useHeroesQuery } from "@/features/heroes/useHeroesQueries";
import { useTranslation } from "@/features/i18n/useTranslation";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { PaginatedHeroesData } from "@/models/hero";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";
import LandingLeadFields from "./LandingLeadFields";

interface LandingHeroSectionProps {
  initialHeroes?: PaginatedHeroesData;
}

export default function LandingHeroSection({
  initialHeroes,
}: LandingHeroSectionProps) {
  const { t, locale, direction } = useTranslation();
  const isRtl = direction === "rtl";

  const { data: heroesData } = useHeroesQuery(
    { Language: locale, PageNumber: 1, PageSize: 5 },
    initialHeroes
  );
  const firstHero = heroesData?.items?.[0];
  const heroBgSrc = firstHero?.imageUrl
    ? getFullImageUrl(firstHero.imageUrl)
    : "/HomePage/hero/homeImage.jpg";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [notes, setNotes] = useState("");
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    if (!budget || !timeframe || !notes.trim()) {
      setShowMoreFields(true);
      toast.error(
        locale === "ar"
          ? "يرجى استكمال الميزانية وموعد الشراء والملاحظات."
          : "Please complete your budget, timeframe, and notes."
      );
      return;
    }
    leadMutation.mutate({
      name,
      phone,
      budget,
      timeframe,
      notes,
      sourceSection: "hero_enquiry_form",
      locale,
    });
  }

  const whatsappMsg =
    locale === "ar"
      ? "مرحباً، أرغب في الحصول على أفضل العروض وخطط السداد في الغردقة."
      : "Hello, I would like to receive current Hurghada property offers and payment plans.";

  return (
    <section
      dir={direction}
      className="relative overflow-hidden bg-[#1B3A6B] py-8 sm:py-11 lg:py-14"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <Image
            src={heroBgSrc}
            alt="Blue Horizon Red Sea Properties"
            fill
            priority
            className={`object-cover object-center ${isRtl ? "scale-x-[-1]" : ""}`}
          />
        </motion.div>
        <div
          className={`absolute inset-0 ${
            isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
          } from-[#1B3A6B]/95 via-[#1B3A6B]/80 to-[#1B3A6B]/55`}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="text-white lg:col-span-7"
        >
          <h1
            className="text-[26px] font-bold leading-[1.14] tracking-[-0.02em] sm:text-[38px] lg:text-[46px]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {t(
              "landing.hero.heading",
              "Own a Verified Red Sea Property With Flexible Payment Plans"
            )}
          </h1>

          <p
            className="mt-3 max-w-xl text-[14.5px] leading-[1.6] text-white/90 sm:text-[16px]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t(
              "landing.hero.subtitle",
              "Standard, mid-range, and beachfront luxury developments in Hurghada — curated around your budget and investment goals."
            )}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#featured"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B8963E] px-7 py-3 text-[14px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4A843] sm:w-auto"
            >
              <span>{t("landing.hero.ctaFeatured", "Explore Featured Offers")}</span>
              <FiArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </a>

            <TrackedWhatsAppButton
              placement="landing_hero"
              label={t("landing.hero.ctaWhatsapp", "Message Us on WhatsApp")}
              prefilledMessage={whatsappMsg}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-[14px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BA5A] sm:w-auto"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.14, ease: LUXURY_EASE }}
          className="lg:col-span-5"
        >
          <div className="rounded-[20px] border border-white/20 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:rounded-[24px] sm:p-6">
            <div className="border-b border-[#E2E8F3] pb-3">
              <h2
                className="text-[18px] font-bold text-[#202326] sm:text-[21px]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {t("landing.heroForm.title", "Get Personalized Property Options")}
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#65706B]">
                {t(
                  "landing.heroForm.subtitle",
                  "Leave your contact details to receive prices, floor plans, and payment terms."
                )}
              </p>
            </div>

            {submitted ? (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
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
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-[12px] font-semibold text-[#1B3A6B] underline"
                >
                  {t("landing.common.sendAnother", "Send another enquiry")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <LandingLeadFields
                  name={name}
                  phone={phone}
                  onNameChange={setName}
                  onPhoneChange={setPhone}
                  budget={showMoreFields ? budget : undefined}
                  onBudgetChange={showMoreFields ? setBudget : undefined}
                  timeframe={showMoreFields ? timeframe : undefined}
                  onTimeframeChange={showMoreFields ? setTimeframe : undefined}
                  notes={showMoreFields ? notes : undefined}
                  onNotesChange={showMoreFields ? setNotes : undefined}
                  twoColumnsOnSm
                  showLabels={false}
                />

                <button
                  type="button"
                  onClick={() => setShowMoreFields((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#2B5FA6] hover:text-[#1B3A6B]"
                >
                  <span>
                    {showMoreFields
                      ? locale === "ar"
                        ? "إخفاء الميزانية والموعد والملاحظات"
                        : "Hide budget, timeframe & notes"
                      : locale === "ar"
                        ? "+ استكمل الميزانية وموعد الشراء والملاحظات (مطلوب)"
                        : "+ Budget, timeframe & notes (Required)"}
                  </span>
                  <FiChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showMoreFields ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <button
                  type="submit"
                  disabled={leadMutation.isPending}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2B5FA6] disabled:opacity-60"
                >
                  <FiSend className="h-4 w-4" />
                  <span>
                    {leadMutation.isPending
                      ? t("landing.common.submitting", "Sending...")
                      : t("landing.heroForm.submit", "Get Free Property Selection")}
                  </span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
