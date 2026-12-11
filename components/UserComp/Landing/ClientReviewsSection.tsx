"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiPlay, FiStar, FiUser, FiX } from "react-icons/fi";
import { useTranslation } from "@/features/i18n/useTranslation";
import {
  CLIENT_REVIEWS,
  ClientReviewItem,
} from "@/features/reviews/clientReviewsData";
import { cardGridItemVariants } from "@/shared/utils/motionPresets";

export default function ClientReviewsSection() {
  const { t, locale, direction } = useTranslation();
  const isAr = locale === "ar";
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.14 });

  return (
    <section
      ref={ref}
      id="reviews"
      dir={direction}
      className="bg-[#F9F7F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8963E]">
            {t("landing.reviews.eyebrow", "CLIENT TESTIMONIALS")}
          </p>
          <h2
            className="mt-2 text-[26px] font-bold leading-tight text-[#202326] sm:text-[34px] lg:text-[40px]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {t("landing.reviews.heading", "Trusted by Homeowners & Investors")}
          </h2>
          <p className="mt-2.5 text-[15px] text-[#65706B]">
            {t(
              "landing.reviews.subtitle",
              "Real stories from buyers who purchased coastal apartments and villas in Hurghada with Blue Horizon."
            )}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_REVIEWS.map((review: ClientReviewItem, idx) => (
            <motion.article
              key={review.id}
              custom={idx}
              variants={cardGridItemVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex h-full flex-col justify-between rounded-[20px] border border-[#E2E8F3] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#D4A843]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <FiStar key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  {review.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoUrl(review.videoUrl || null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3A6B]/10 px-3 py-1 text-[11px] font-semibold text-[#1B3A6B] hover:bg-[#1B3A6B]/20"
                    >
                      <FiPlay className="h-3 w-3" />
                      <span>{t("landing.reviews.watchVideo", "Video")}</span>
                    </button>
                  )}
                </div>

                <p className="mt-4 text-[14px] leading-[1.65] text-[#202326]">
                  &ldquo;{isAr ? review.quote.ar : review.quote.en}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#E2E8F3] pt-4">
                {review.photoUrl ? (
                  <img
                    src={review.photoUrl}
                    alt={review.clientName}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B3A6B]/10 text-[#1B3A6B]">
                    <FiUser className="h-5 w-5" />
                  </div>
                )}

                <div>
                  <p
                    className="text-[14px] font-bold text-[#202326]"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {review.clientName}
                  </p>
                  <p className="text-[12px] text-[#65706B]">
                    {isAr ? review.origin.ar : review.origin.en}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#2B5FA6]">
                    {isAr ? review.propertyBought.ar : review.propertyBought.en}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {activeVideoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveVideoUrl(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideoUrl(null)}
              aria-label="Close video"
              className="absolute top-3 end-3 z-10 rounded-full bg-white/90 p-2 text-[#202326]"
            >
              <FiX className="h-5 w-5" />
            </button>
            <iframe
              src={activeVideoUrl}
              title="Client Video Testimonial"
              className="aspect-video w-full"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
