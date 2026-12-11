"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiMessageCircle, FiMinus, FiPlus, FiShield, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useSiteSetting } from "@/features/keyValues/useKeyValuesQueries";
import LandingLeadForm from "./LandingLeadForm";
import type { LandingCopy } from "./landingCopy";

interface LandingSupportSectionsProps {
  locale: string;
  copy: LandingCopy;
}

const QUESTIONS = [
  {
    en: "Can you help me choose the right project?",
    ar: "هل يمكنكم مساعدتي في اختيار المشروع المناسب؟",
    answerEn:
      "Yes. Share your budget, preferred location, and purchase timeframe for tailored guidance.",
    answerAr:
      "نعم. شاركنا الميزانية والموقع المفضل وموعد الشراء للحصول على خيارات مناسبة.",
  },
  {
    en: "Do developments offer payment plans?",
    ar: "هل توفر المشاريع خطط سداد؟",
    answerEn:
      "Many developments offer flexible payment plans. We confirm the current options for each property.",
    answerAr:
      "توفر العديد من المشاريع خطط سداد مرنة، ونؤكد الخيارات المتاحة لكل عقار.",
  },
  {
    en: "Can I receive the full property catalogue?",
    ar: "هل يمكنني الحصول على دليل العقارات الكامل؟",
    answerEn:
      "Yes. Submit the catalogue form or contact our team on WhatsApp.",
    answerAr:
      "نعم. يمكنك إرسال نموذج الكتالوج أو التواصل مع الفريق عبر واتساب.",
  },
];

export default function LandingSupportSections({
  locale,
  copy,
}: LandingSupportSectionsProps) {
  const whatsappUrl = useSiteSetting("whatsapp", "");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isRtl = locale === "ar";

  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="relative min-h-[360px] overflow-hidden rounded-[28px] lg:col-span-6 lg:min-h-[480px]">
            <Image
              src="/HomePage/WhyBlueHorizon/Architecture — reference crop.png"
              alt="Blue Horizon real estate expertise"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102A50]/45 via-transparent to-transparent" />
          </div>

          <div className={`lg:col-span-6 ${isRtl ? "text-right" : "text-left"}`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A88635]">
              {copy.aboutEyebrow}
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#172033] sm:text-[42px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.aboutHeading}
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#65706B]">
              {copy.aboutDescription}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: FiShield, en: "Verified guidance", ar: "إرشاد موثوق" },
                { icon: FiUsers, en: "Personal support", ar: "دعم شخصي" },
                { icon: FiShield, en: "Investment focus", ar: "تركيز استثماري" },
              ].map((item) => (
                <div
                  key={item.en}
                  className="rounded-[18px] border border-[#E2E8F3] bg-[#F8FAFD] p-4"
                >
                  <item.icon className="h-5 w-5 text-[#B8963E]" />
                  <p className="mt-3 text-sm font-bold text-[#202326]">
                    {locale === "ar" ? item.ar : item.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF0F7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className={`lg:col-span-5 ${isRtl ? "text-right" : "text-left"}`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A88635]">
              {copy.catalogueEyebrow}
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.12] text-[#172033] sm:text-[40px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.catalogueHeading}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#65706B]">
              {copy.catalogueDescription}
            </p>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <FaWhatsapp className="h-5 w-5" />
                {copy.whatsapp}
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <LandingLeadForm copy={copy} compact source="catalogue" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className={`mx-auto max-w-2xl text-center`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A88635]">
              {copy.reviewEyebrow}
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.12] text-[#172033] sm:text-[40px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.reviewHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                en: "Clear guidance",
                ar: "إرشاد واضح",
                textEn: "A direct and understandable property journey.",
                textAr: "رحلة عقارية واضحة ومباشرة.",
              },
              {
                en: "Personal follow-up",
                ar: "متابعة شخصية",
                textEn: "Support aligned with your timing and preferences.",
                textAr: "دعم يتناسب مع موعدك وتفضيلاتك.",
              },
              {
                en: "Market knowledge",
                ar: "معرفة بالسوق",
                textEn: "Local insight across key Red Sea destinations.",
                textAr: "معرفة بالسوق المحلي عبر أهم وجهات البحر الأحمر.",
              },
            ].map((item) => (
              <article
                key={item.en}
                className="rounded-[22px] border border-[#E2E8F3] bg-[#F8FAFD] p-6"
              >
                <FiMessageCircle
                  className="h-5 w-5 text-[#B8963E]"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-lg font-bold text-[#202326]">
                  {locale === "ar" ? item.ar : item.en}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#65706B]">
                  {locale === "ar" ? item.textAr : item.textEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102A50] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className={`lg:col-span-5 ${isRtl ? "text-right" : "text-left"}`}>
            <h2
              className="text-[32px] font-semibold leading-[1.12] text-white sm:text-[42px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.faqHeading}
            </h2>
          </div>
          <div className="divide-y divide-white/15 lg:col-span-7">
            {QUESTIONS.map((question, index) => {
              const open = openFaq === index;
              return (
                <div key={question.en}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start text-sm font-bold text-white sm:text-base"
                  >
                    <span>{locale === "ar" ? question.ar : question.en}</span>
                    {open ? (
                      <FiMinus className="h-5 w-5 shrink-0 text-[#D4A843]" />
                    ) : (
                      <FiPlus className="h-5 w-5 shrink-0 text-[#D4A843]" />
                    )}
                  </button>
                  {open && (
                    <p className="pb-5 text-sm leading-7 text-white/70">
                      {locale === "ar" ? question.answerAr : question.answerEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#B8963E] py-12 sm:py-14">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className={isRtl ? "text-right" : "text-left"}>
            <h2
              className="text-[28px] font-semibold leading-tight text-white sm:text-[36px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {copy.finalHeading}
            </h2>
            <p className="mt-2 text-sm text-white/85">{copy.finalDescription}</p>
          </div>
          <a
            href={`/${locale}/contact`}
            className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#102A50] transition-transform hover:-translate-y-0.5"
          >
            {copy.finalCta}
            <FiArrowRight className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`} />
          </a>
        </div>
      </section>
    </>
  );
}
