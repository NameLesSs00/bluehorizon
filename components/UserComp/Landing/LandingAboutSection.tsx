"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiAward,
  FiCheckCircle,
  FiFileText,
  FiGlobe,
  FiHome,
  FiShield,
} from "react-icons/fi";
import { useTranslation } from "@/features/i18n/useTranslation";
import { cardGridItemVariants, LUXURY_EASE } from "@/shared/utils/motionPresets";

export default function LandingAboutSection() {
  const { t, direction } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.14 });

  const metrics = [
    {
      value: "30+",
      label: t("landing.about.metric1", "Verified Hurghada Developments"),
    },
    {
      value: "0%",
      label: t("landing.about.metric2", "Buyer Commission on Primary Units"),
    },
    {
      value: "4",
      label: t("landing.about.metric3", "Advisory Languages (EN, AR, DE, RU)"),
    },
  ];

  const advantages = [
    {
      Icon: FiShield,
      title: t("landing.about.adv1Title", "Legal Due Diligence"),
      desc: t(
        "landing.about.adv1Desc",
        "Full verification of green contracts, developer licenses, and unit title deeds before you pay."
      ),
    },
    {
      Icon: FiAward,
      title: t("landing.about.adv2Title", "Direct Developer Pricing"),
      desc: t(
        "landing.about.adv2Desc",
        "Official developer price lists, launch discounts, and flexible installment schedules."
      ),
    },
    {
      Icon: FiGlobe,
      title: t("landing.about.adv3Title", "Remote Buying Support"),
      desc: t(
        "landing.about.adv3Desc",
        "Live video viewings, digital reservation, and power-of-attorney coordination from abroad."
      ),
    },
    {
      Icon: FiFileText,
      title: t("landing.about.adv4Title", "Transparent Comparison"),
      desc: t(
        "landing.about.adv4Desc",
        "Side-by-side comparison of maintenance fees, delivery dates, and rental yield potential."
      ),
    },
    {
      Icon: FiHome,
      title: t("landing.about.adv5Title", "Furnishing & Rental Care"),
      desc: t(
        "landing.about.adv5Desc",
        "End-to-end handover inspection, interior furnishing, and short/long-term rental management."
      ),
    },
    {
      Icon: FiCheckCircle,
      title: t("landing.about.adv6Title", "Dedicated After-Sales"),
      desc: t(
        "landing.about.adv6Desc",
        "Continued assistance with utilities, residency guidance, and future resale support."
      ),
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      dir={direction}
      className="bg-gradient-to-b from-[#F4F7FC] to-[#E6EEF9] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B5FA6]">
              {t("landing.about.eyebrow", "ABOUT BLUE HORIZON")}
            </p>
            <h2
              className="mt-2 text-[26px] font-bold leading-tight text-[#12284A] sm:text-[34px] lg:text-[38px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {t(
                "landing.about.heading",
                "Your Trusted Real Estate Partner in Hurghada"
              )}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#455670]">
              {t(
                "landing.about.description",
                "Blue Horizon specializes in verified coastal compounds, investment apartments, and holiday homes across Hurghada, Sahl Hasheesh, El Gouna, and Magawish. We guide local and international buyers from shortlist to handover with complete transparency."
              )}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#C8D7EC] pt-6">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#C8D7EC] bg-white/90 p-3.5 shadow-2xs"
                >
                  <p
                    className="text-[24px] font-bold text-[#1B3A6B] sm:text-[30px]"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {m.value}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#455670]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {advantages.map(({ Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                custom={idx}
                variants={cardGridItemVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="rounded-[18px] border border-[#C8D7EC] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3A6B] hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B3A6B] to-[#2B5FA6] text-white shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="mt-3.5 text-[16px] font-bold text-[#1B3A6B]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#455670]">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
