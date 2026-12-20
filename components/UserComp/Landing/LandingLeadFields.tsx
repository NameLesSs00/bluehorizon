"use client";

import { useEffect, useState } from "react";
import { FiChevronDown, FiMessageSquare, FiPhone, FiUser } from "react-icons/fi";
import { useTranslation } from "@/features/i18n/useTranslation";
import { captureUtmAttribution } from "@/shared/utils/utmTracker";

interface LandingLeadFieldsProps {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  budget?: string;
  onBudgetChange?: (value: string) => void;
  timeframe?: string;
  onTimeframeChange?: (value: string) => void;
  notes?: string;
  onNotesChange?: (value: string) => void;
  twoColumnsOnSm?: boolean;
  showLabels?: boolean;
  surfaceClassName?: string;
}

export default function LandingLeadFields({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  budget,
  onBudgetChange,
  timeframe,
  onTimeframeChange,
  notes,
  onNotesChange,
  twoColumnsOnSm = false,
  showLabels = true,
  surfaceClassName = "bg-[#F9F7F4]",
}: LandingLeadFieldsProps) {
  const { t, locale } = useTranslation();
  const [utmValues, setUtmValues] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
  });

  useEffect(() => {
    const utm = captureUtmAttribution();
    setUtmValues({
      utm_source: utm.utm_source || "",
      utm_medium: utm.utm_medium || "",
      utm_campaign: utm.utm_campaign || "",
      utm_content: utm.utm_content || "",
      utm_term: utm.utm_term || "",
    });
  }, []);

  const inputClass = `w-full h-11 rounded-xl border border-[#D0D9EA] ${surfaceClassName} py-2.5 ps-10 pe-3.5 text-[14px] text-[#202326] placeholder:text-[#8B9590] shadow-2xs transition-all duration-200 outline-none focus:border-[#2B5FA6] focus:bg-white focus:ring-3 focus:ring-[#2B5FA6]/12`;
  const selectClass = `w-full h-11 appearance-none rounded-xl border border-[#D0D9EA] ${surfaceClassName} ps-3.5 pe-9 py-2.5 text-[13.5px] text-[#202326] shadow-2xs transition-all duration-200 outline-none focus:border-[#2B5FA6] focus:bg-white focus:ring-3 focus:ring-[#2B5FA6]/12`;

  return (
    <div className="space-y-3.5">
      <input type="hidden" name="utm_source" value={utmValues.utm_source} readOnly />
      <input type="hidden" name="utm_medium" value={utmValues.utm_medium} readOnly />
      <input type="hidden" name="utm_campaign" value={utmValues.utm_campaign} readOnly />
      <input type="hidden" name="utm_content" value={utmValues.utm_content} readOnly />
      <input type="hidden" name="utm_term" value={utmValues.utm_term} readOnly />
      <div
        className={
          twoColumnsOnSm
            ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2"
            : "space-y-3.5"
        }
      >
        <div>
          {showLabels && (
            <label className="mb-1.5 block text-[12px] font-semibold text-[#202326]">
              {t("landing.common.nameLabel", "Your Name *")}
            </label>
          )}
          <div className="relative">
            <FiUser className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder={t("landing.common.namePlaceholder", "Full name")}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          {showLabels && (
            <label className="mb-1.5 block text-[12px] font-semibold text-[#202326]">
              {t("landing.common.phoneLabel", "Phone / WhatsApp *")}
            </label>
          )}
          <div className="relative">
            <FiPhone className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
            <input
              type="tel"
              required
              minLength={10}
              autoComplete="tel"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              placeholder="+201000000000"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {(onBudgetChange || onTimeframeChange) && (
        <div
          className={
            twoColumnsOnSm
              ? "grid grid-cols-1 items-end gap-3.5 sm:grid-cols-2"
              : "space-y-3.5"
          }
        >
          {onBudgetChange && (
            <div>
              {showLabels && (
                <label className="mb-1.5 block text-[12px] font-semibold text-[#202326]">
                  {t("landing.common.budgetLabel", "Purchase Budget *")}
                </label>
              )}
              <div className="relative">
                <select
                  required
                  value={budget || ""}
                  onChange={(e) => onBudgetChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="">
                    {t("landing.common.selectBudget", "Select budget range *")}
                  </option>
                  <option value="Under $75,000">
                    {t("landing.budgets.under75", "Under $75,000")}
                  </option>
                  <option value="$75,000 - $150,000">
                    {t("landing.budgets.mid", "$75,000 - $150,000")}
                  </option>
                  <option value="$150,000 - $250,000">
                    {t("landing.budgets.high", "$150,000 - $250,000")}
                  </option>
                  <option value="$250,000+">
                    {t("landing.budgets.luxury", "$250,000+")}
                  </option>
                </select>
                <FiChevronDown className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
              </div>
            </div>
          )}

          {onTimeframeChange && (
            <div>
              {showLabels && (
                <label className="mb-1.5 block text-[12px] font-semibold text-[#202326]">
                  {t("landing.common.timeframeLabel", "Purchase Timeframe *")}
                </label>
              )}
              <div className="relative">
                <select
                  required
                  value={timeframe || ""}
                  onChange={(e) => onTimeframeChange(e.target.value)}
                  className={selectClass}
                >
                  <option value="">
                    {t("landing.common.selectTimeframe", "Select timeframe *")}
                  </option>
                  <option value="Immediately (1-3 months)">
                    {t("landing.timeframes.immediate", "Immediately (1-3 months)")}
                  </option>
                  <option value="Within 3-6 months">
                    {t("landing.timeframes.months3to6", "Within 3-6 months")}
                  </option>
                  <option value="Within 6-12 months">
                    {t("landing.timeframes.months6to12", "Within 6-12 months")}
                  </option>
                  <option value="Exploring options">
                    {t("landing.timeframes.exploring", "Exploring options")}
                  </option>
                </select>
                <FiChevronDown className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
              </div>
            </div>
          )}
        </div>
      )}

      {onNotesChange && (
        <div>
          {showLabels && (
            <label className="mb-1.5 block text-[12px] font-semibold text-[#202326]">
              {locale === "ar" ? "ملاحظات *" : "Notes *"}
            </label>
          )}
          <div className="relative">
            <FiMessageSquare className="pointer-events-none absolute top-3.5 start-3.5 h-4 w-4 text-[#65706B]" />
            <textarea
              rows={2}
              required
              value={notes || ""}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder={
                locale === "ar"
                  ? "نوع الوحدة، المنطقة، أو الوقت المناسب للتواصل"
                  : "Preferred unit type, area, or best time to call"
              }
              className={`w-full resize-none rounded-xl border border-[#D0D9EA] ${surfaceClassName} py-2.5 ps-10 pe-3.5 text-[14px] text-[#202326] placeholder:text-[#8B9590] shadow-2xs transition-all duration-200 outline-none focus:border-[#2B5FA6] focus:bg-white focus:ring-3 focus:ring-[#2B5FA6]/12`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
