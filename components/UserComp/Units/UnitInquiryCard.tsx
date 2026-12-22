"use client";

import { useState } from "react";
import { FiTool } from "react-icons/fi";
import { createContact } from "@/clientApi/contactsApi";
import { useTranslation } from "@/features/i18n/useTranslation";
import { MaintenanceType } from "@/models/resale";
import { formatUnitMaintenance } from "./unitTypes";

interface UnitInquiryCardProps {
  priceFormatted: string;
  currency?: string;
  unitTitle: string;
  unitId: number;
  unitType: "primary" | "resale";
  isMaintenance?: boolean;
  maintenanceType?: MaintenanceType | null;
  maintenanceTotalPrice?: number | null;
  maintenanceYearlyPrice?: number | null;
}

export default function UnitInquiryCard({
  priceFormatted,
  currency,
  unitTitle,
  unitId,
  unitType,
  isMaintenance,
  maintenanceType,
  maintenanceTotalPrice,
  maintenanceYearlyPrice,
}: UnitInquiryCardProps) {
  const { locale } = useTranslation();
  const maintenanceInfo = formatUnitMaintenance({
    isMaintenance,
    maintenanceType,
    maintenanceTotalPrice,
    maintenanceYearlyPrice,
    currency,
    locale,
  });
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    `Hello, I am interested in ${unitTitle} and would like to receive more details.`
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !email || !phone) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await createContact({
        firstName,
        lastName: lastName || "Client",
        email,
        phone,
        type: "BuyUnit",
        hearFrom: "Other",
        notes: message,
      });

      setSubmitSuccess(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
    } catch {
      setErrorMessage("Failed to send inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sticky top-24 rounded-[24px] border border-[#D9E2EE] bg-white p-6 sm:p-7 shadow-sm">
      {/* Price Header */}
      <div className="pb-5 border-b border-[#D9E2EE]">
        <span
          className="block text-xs font-semibold uppercase tracking-wider text-[#6B7570]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Asking Price
        </span>
        <span
          className="block text-2xl sm:text-3xl font-extrabold text-[#2B5FA6]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {priceFormatted}
        </span>

        {maintenanceInfo && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#B8963E]/35 bg-[#FBF8F1] px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#6B7570]">
              <FiTool className="h-3.5 w-3.5 shrink-0 text-[#B8963E]" />
              <span>{maintenanceInfo.label}</span>
            </span>
            <span
              className="font-bold text-[#1B3A6B]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {maintenanceInfo.value}
            </span>
          </div>
        )}
      </div>

      {/* Inquiry Form */}
      <div className="mt-5">
        <h3
          className="text-lg font-bold text-[#202326]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Inquire About This Property
        </h3>
        <p
          className="mt-1 text-xs text-[#6B7570]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Speak directly with our investment advisors.
        </p>

        {submitSuccess ? (
          <div className="mt-5 rounded-xl bg-[#E5ECF6] p-4 text-center">
            <h4
              className="text-sm font-bold text-[#2B5FA6]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Inquiry Sent Successfully
            </h4>
            <p
              className="mt-1 text-xs text-[#202326]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Our team will review your request and get in touch with you shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitSuccess(false)}
              className="mt-3 text-xs font-semibold text-[#2B5FA6] underline"
            >
              Send another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            {errorMessage && (
              <div className="rounded-lg bg-red-50 p-2.5 text-xs text-red-600">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-[#202326] mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full rounded-xl bg-[#F0F3FA] px-3 py-2 text-xs text-[#202326] placeholder-[#8A9590] outline-none border border-transparent focus:border-[#2B5FA6]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#202326] mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full rounded-xl bg-[#F0F3FA] px-3 py-2 text-xs text-[#202326] placeholder-[#8A9590] outline-none border border-transparent focus:border-[#2B5FA6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#202326] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-xl bg-[#F0F3FA] px-3 py-2 text-xs text-[#202326] placeholder-[#8A9590] outline-none border border-transparent focus:border-[#2B5FA6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#202326] mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 ..."
                className="w-full rounded-xl bg-[#F0F3FA] px-3 py-2 text-xs text-[#202326] placeholder-[#8A9590] outline-none border border-transparent focus:border-[#2B5FA6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#202326] mb-1">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl bg-[#F0F3FA] px-3 py-2 text-xs text-[#202326] placeholder-[#8A9590] outline-none border border-transparent focus:border-[#2B5FA6] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#2B5FA6] py-3 text-xs font-bold text-white transition-colors hover:bg-[#1B3A6B] disabled:opacity-60 cursor-pointer"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

