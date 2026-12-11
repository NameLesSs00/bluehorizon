"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useSiteSetting } from "@/features/keyValues/useKeyValuesQueries";
import { trackWhatsAppClick } from "@/shared/utils/trackingEvents";

interface TrackedWhatsAppButtonProps {
  placement: string;
  label: string;
  prefilledMessage?: string;
  projectName?: string;
  className?: string;
  iconClassName?: string;
}

function buildWhatsAppHref(baseUrl: string, message?: string): string {
  if (!baseUrl) return "";
  if (!message) return baseUrl;
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    const sep = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${sep}text=${encodeURIComponent(message)}`;
  }
}

export default function TrackedWhatsAppButton({
  placement,
  label,
  prefilledMessage,
  projectName,
  className = "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BA5A] hover:shadow-md",
  iconClassName = "h-4 w-4 shrink-0",
}: TrackedWhatsAppButtonProps) {
  const rawWhatsappUrl = useSiteSetting("whatsapp", "");
  const href = buildWhatsAppHref(rawWhatsappUrl, prefilledMessage);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(placement, projectName)}
      className={className}
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <FaWhatsapp className={iconClassName} />
      <span>{label}</span>
    </a>
  );
}
