"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FiArrowLeft, FiCheckCircle, FiSend } from "react-icons/fi";
import { toast } from "sonner";
import TrackedWhatsAppButton from "@/components/UserComp/Common/TrackedWhatsAppButton";
import { useCurrencyStore } from "@/features/currency/useCurrencyStore";
import { useTranslation } from "@/features/i18n/useTranslation";
import {
  buildBudgetBrackets,
  formatQuizMoney,
} from "@/features/leads/quizBrackets";
import { useLandingLeadMutation } from "@/features/leads/useLandingLeadMutation";
import { usePublicProjectsQuery } from "@/features/projects/useProjectsQueries";
import { LUXURY_EASE } from "@/shared/utils/motionPresets";
import LandingLeadFields from "./LandingLeadFields";

export default function LeadQualificationSection() {
  const { t, locale, direction } = useTranslation();
  const currentCurrency = useCurrencyStore((state) => state.currentCurrency);
  const isRtl = direction === "rtl";
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedBracketId, setSelectedBracketId] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const { data: projectsData } = usePublicProjectsQuery({
    Language: locale,
    Currency: currentCurrency,
    IsLandingPage: true,
    PageNumber: 1,
    PageSize: 100,
  });

  const projects = useMemo(
    () =>
      (projectsData?.items ?? []).filter(
        (project) => project.isLandingPage === true
      ),
    [projectsData?.items]
  );
  const brackets = useMemo(
    () => buildBudgetBrackets(projects, currentCurrency),
    [projects, currentCurrency]
  );

  const activeMatches = useMemo(() => {
    const found = brackets.find((b) => b.id === selectedBracketId);
    return (found?.matches ?? []).slice(0, 3);
  }, [brackets, selectedBracketId]);

  const timeframes = [
    {
      value: "Immediately (1-3 months)",
      label: t("landing.timeframes.immediate", "Immediately (1–3 months)"),
    },
    {
      value: "Within 3-6 months",
      label: t("landing.timeframes.months3to6", "Within 3–6 months"),
    },
    {
      value: "Within 6-12 months",
      label: t("landing.timeframes.months6to12", "Within 6–12 months"),
    },
    {
      value: "Exploring options",
      label: t("landing.timeframes.exploring", "Exploring options"),
    },
  ];

  const leadMutation = useLandingLeadMutation(() => setDone(true));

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
      budget,
      timeframe,
      notes: notes || undefined,
      projectName: activeMatches.map((m) => m.project.name).join(", ") || undefined,
      sourceSection: "qualification_quiz",
      locale,
    });
  }

  const whatsappSummary =
    locale === "ar"
      ? `مرحباً، أبحث عن عقار في الغردقة. الميزانية: ${budget || "غير محدد"} | موعد الشراء المتوقع: ${timeframe || "غير محدد"}`
      : `Hello, I'm looking for a property in Hurghada. Budget: ${budget || "Flexible"} | Timeframe: ${timeframe || "Flexible"}`;

  return (
    <section ref={ref} dir={direction} className="bg-[#F9F7F4] py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="rounded-[24px] border border-[#E2E8F3] bg-white p-5 shadow-sm sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8963E]">
                {t("landing.quiz.eyebrow", "QUICK PROPERTY MATCH")}
              </p>
              <h2
                className="mt-1.5 text-[22px] font-bold text-[#202326] sm:text-[30px]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {t(
                  "landing.quiz.heading",
                  "Find Properties That Match Your Budget & Timeline"
                )}
              </h2>
            </div>

            {!done && (
              <span className="rounded-full bg-[#E5ECF6] px-3.5 py-1 text-[12px] font-semibold text-[#1B3A6B]">
                {t("landing.quiz.stepLabel", "Step {step} of 3").replace(
                  "{step}",
                  String(step)
                )}
              </span>
            )}
          </div>

          {!done && (
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F3]">
              <div
                className="h-full rounded-full bg-[#B8963E] transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          )}

          {done ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <FiCheckCircle className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-3 text-[18px] font-bold text-emerald-900">
                {t("landing.quiz.doneTitle", "Your Matched Selection Is On Its Way")}
              </h3>
              <p className="mt-1.5 text-[14px] text-emerald-800">
                {t(
                  "landing.quiz.doneDesc",
                  "Our advisor will send curated units matching your budget and timeframe."
                )}
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedWhatsAppButton
                  placement="quiz_completed"
                  label={t("landing.quiz.whatsappNow", "Send Selection on WhatsApp Now")}
                  prefilledMessage={whatsappSummary}
                />
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setStep(1);
                    setName("");
                    setPhone("");
                  }}
                  className="min-h-[44px] rounded-full border border-[#D0D9EA] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1B3A6B]"
                >
                  {t("landing.quiz.restart", "Start Again")}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-7">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="quiz-step-1"
                    initial={{ opacity: 0, x: isRtl ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRtl ? 12 : -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[15px] font-semibold text-[#202326]">
                      {t("landing.quiz.q1", "1. What is your preferred purchase budget?")}
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {brackets.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedBracketId(item.id);
                            setBudget(item.label);
                            setStep(2);
                          }}
                          className={`flex min-h-[54px] items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-start text-[14px] font-semibold transition-all ${
                            selectedBracketId === item.id
                              ? "border-[#1B3A6B] bg-[#1B3A6B] text-white"
                              : "border-[#D0D9EA] bg-[#F9F7F4] text-[#202326] hover:border-[#2B5FA6] hover:bg-white"
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.count > 0 && (
                            <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#1B3A6B]">
                              {locale === "ar"
                                ? `${item.count} مشاريع`
                                : `${item.count} projects`}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="quiz-step-2"
                    initial={{ opacity: 0, x: isRtl ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRtl ? 12 : -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[15px] font-semibold text-[#202326]">
                      {t("landing.quiz.q2", "2. When are you planning to purchase?")}
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {timeframes.map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => {
                            setTimeframe(item.value);
                            setStep(3);
                          }}
                          className={`min-h-[54px] rounded-xl border px-4 py-3.5 text-start text-[14px] font-semibold transition-all ${
                            timeframe === item.value
                              ? "border-[#1B3A6B] bg-[#1B3A6B] text-white"
                              : "border-[#D0D9EA] bg-[#F9F7F4] text-[#202326] hover:border-[#2B5FA6] hover:bg-white"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#65706B] hover:text-[#1B3A6B]"
                    >
                      <FiArrowLeft className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
                      <span>{t("landing.common.back", "Back")}</span>
                    </button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="quiz-step-3"
                    initial={{ opacity: 0, x: isRtl ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRtl ? 12 : -12 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {activeMatches.length > 0 && (
                      <div className="rounded-xl border border-[#E2E8F3] bg-[#F9F7F4] p-4">
                        <p className="text-[12px] font-bold uppercase tracking-wider text-[#2B5FA6]">
                          {locale === "ar"
                            ? "مشاريع مطابقة لميزانيتك:"
                            : "Matching live projects in your budget:"}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {activeMatches.map(({ project, price }) => (
                            <span
                              key={project.id}
                              className="rounded-lg border border-[#D0D9EA] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#202326]"
                            >
                              {project.name} ({formatQuizMoney(price, currentCurrency)})
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="text-[15px] font-semibold text-[#202326]">
                      {t(
                        "landing.quiz.q3",
                        "3. Where should we send your matching property options?"
                      )}
                    </p>

                    <LandingLeadFields
                      name={name}
                      phone={phone}
                      onNameChange={setName}
                      onPhoneChange={setPhone}
                      notes={notes}
                      onNotesChange={setNotes}
                      twoColumnsOnSm
                      showLabels={false}
                    />

                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-[#65706B] hover:text-[#1B3A6B]"
                      >
                        <FiArrowLeft className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
                        <span>{t("landing.common.back", "Back")}</span>
                      </button>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <TrackedWhatsAppButton
                          placement="quiz_step3"
                          label={t("landing.common.chatWhatsapp", "Chat on WhatsApp")}
                          prefilledMessage={whatsappSummary}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-[13px] font-semibold text-white hover:bg-[#20BA5A]"
                        />
                        <button
                          type="submit"
                          disabled={leadMutation.isPending}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#2B5FA6] disabled:opacity-60"
                        >
                          <FiSend className="h-4 w-4" />
                          <span>
                            {leadMutation.isPending
                              ? t("landing.common.submitting", "Sending...")
                              : t("landing.quiz.submit", "Get Matching Units")}
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
