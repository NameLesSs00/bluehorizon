"use client";

import { FormEvent, useState } from "react";
import { FiLock, FiSend } from "react-icons/fi";
import { useCreateContactMutation } from "@/features/contacts/useContactsQueries";
import type { LandingCopy } from "./landingCopy";

interface LandingLeadFormProps {
  copy: LandingCopy;
  compact?: boolean;
  interest?: string;
  source: string;
}

export default function LandingLeadForm({
  copy,
  compact = false,
  interest,
  source,
}: LandingLeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [error, setError] = useState("");

  const mutation = useCreateContactMutation(() => {
    setName("");
    setPhone("");
    setEmail("");
    setBudget("");
    setTimeframe("");
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !budget ||
      !timeframe
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const nameParts = name.trim().split(/\s+/);
    const firstName = nameParts.shift() || "Client";
    const lastName = nameParts.join(" ") || "Client";

    mutation.mutate({
      firstName,
      lastName,
      email: email.trim(),
      phone: phone.trim(),
      type: "BuyUnit",
      hearFrom: "Advertisement",
      notes: [
        `Landing page: ${source}`,
        interest ? `Interest: ${interest}` : "",
        `Budget: ${budget}`,
        `Timeframe: ${timeframe}`,
      ]
        .filter(Boolean)
        .join(" | "),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-[18px] bg-white shadow-[0_24px_70px_rgba(11,31,66,0.22)] ${
        compact ? "p-3 sm:p-5" : "p-4 sm:p-6"
      }`}
    >
      <div className={`grid grid-cols-2 gap-2 ${compact ? "" : "sm:gap-3"}`}>
        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold text-[#202326] sm:text-xs">
            {copy.name} *
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
            placeholder={copy.name}
            className="h-10 w-full rounded-lg border border-[#D9E2EE] bg-[#F8FAFD] px-2.5 text-xs text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white sm:h-12 sm:rounded-xl sm:px-3.5 sm:text-sm"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold text-[#202326] sm:text-xs">
            {copy.phone} *
          </span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+20"
            className="h-10 w-full rounded-lg border border-[#D9E2EE] bg-[#F8FAFD] px-2.5 text-xs text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white sm:h-12 sm:rounded-xl sm:px-3.5 sm:text-sm"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold text-[#202326] sm:text-xs">
            {copy.budget} *
          </span>
          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            required
            className="h-10 w-full rounded-lg border border-[#D9E2EE] bg-[#F8FAFD] px-2 text-[11px] text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white sm:h-12 sm:rounded-xl sm:px-3.5 sm:text-sm"
          >
            <option value="" disabled>
              {copy.budget}
            </option>
            {copy.budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold text-[#202326] sm:text-xs">
            {copy.timeframe} *
          </span>
          <select
            value={timeframe}
            onChange={(event) => setTimeframe(event.target.value)}
            required
            className="h-10 w-full rounded-lg border border-[#D9E2EE] bg-[#F8FAFD] px-2 text-[11px] text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white sm:h-12 sm:rounded-xl sm:px-3.5 sm:text-sm"
          >
            <option value="" disabled>
              {copy.timeframe}
            </option>
            {copy.timeframeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

          <label className="col-span-2 block">
            <span className="mb-1 block text-[10px] font-semibold text-[#202326] sm:mb-1.5 sm:text-xs">
              {copy.email} *
            </span>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              className="h-10 w-full rounded-lg border border-[#D9E2EE] bg-[#F8FAFD] px-2.5 text-xs text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white sm:h-12 sm:rounded-xl sm:px-3.5 sm:text-sm"
            />
          </label>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-2.5 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#B8963E] text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#D4A843] disabled:cursor-not-allowed disabled:opacity-60 sm:mt-4 sm:h-12 sm:rounded-xl sm:text-sm"
      >
        <FiSend className="h-4 w-4" />
        {mutation.isPending ? copy.submitting : copy.submit}
      </button>

      {mutation.isSuccess && (
        <p
          role="status"
          className="mt-3 rounded-lg bg-[#EDF6F1] px-3 py-2 text-xs font-semibold text-[#28715A]"
        >
          {copy.success}
        </p>
      )}

      <p className="mt-2 flex items-start gap-1.5 text-[9px] leading-3 text-[#65706B] sm:mt-3 sm:text-[10.5px] sm:leading-4">
        <FiLock className="mt-px h-2.5 w-2.5 shrink-0 sm:mt-0.5 sm:h-3 sm:w-3" />
        <span>{copy.privacy}</span>
      </p>
    </form>
  );
}
