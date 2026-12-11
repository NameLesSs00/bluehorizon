"use client";

import { FiPhone, FiUser } from "react-icons/fi";
import { useTranslation } from "@/features/i18n/useTranslation";

interface LandingLeadFieldsProps {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  twoColumnsOnSm?: boolean;
  showLabels?: boolean;
  surfaceClassName?: string;
}

export default function LandingLeadFields({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  twoColumnsOnSm = false,
  showLabels = true,
  surfaceClassName = "bg-[#F9F7F4]",
}: LandingLeadFieldsProps) {
  const { t } = useTranslation();

  const inputClass = `w-full min-h-[48px] rounded-xl border border-[#D0D9EA] ${surfaceClassName} py-3 ps-10 pe-4 text-[14px] text-[#202326] placeholder:text-[#8B9590] shadow-2xs transition-all duration-200 outline-none focus:border-[#2B5FA6] focus:bg-white focus:ring-3 focus:ring-[#2B5FA6]/12`;

  return (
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
            autoComplete="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="+20 / +44 / +49 ..."
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
