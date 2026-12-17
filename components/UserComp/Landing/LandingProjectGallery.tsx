"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface LandingProjectGalleryProps {
  images: string[];
  projectName: string;
  badgeLabel: string;
}

export default function LandingProjectGallery({
  images,
  projectName,
  badgeLabel,
}: LandingProjectGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const safeImages = images.length > 0 ? images : ["/HomePage/hero/homeImage.jpg"];
  const activeIdx = selectedIdx < safeImages.length ? selectedIdx : 0;
  const activeSrc = safeImages[activeIdx];

  function handlePrev() {
    setSelectedIdx((prev) => (prev <= 0 ? safeImages.length - 1 : prev - 1));
  }

  function handleNext() {
    setSelectedIdx((prev) => (prev >= safeImages.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="space-y-2.5">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F9F7F4]">
        <Image
          src={activeSrc}
          alt={projectName}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover object-center"
        />

        <div className="absolute start-3 top-3">
          <span className="inline-flex items-center rounded-full bg-[#B8963E] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white shadow-xs">
            {badgeLabel}
          </span>
        </div>

        {safeImages.length > 1 && (
          <>
            <div
              dir="ltr"
              className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B3A6B] shadow-md transition-colors hover:bg-white"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B3A6B] shadow-md transition-colors hover:bg-white"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="absolute end-3 bottom-3 rounded-full bg-[#202326]/75 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              {activeIdx + 1} / {safeImages.length}
            </div>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div
          data-lenis-prevent
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {safeImages.map((imgUrl, idx) => (
            <button
              key={`${projectName}-modal-thumb-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`View photo ${idx + 1} for ${projectName}`}
              className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg transition-all sm:w-24 ${
                activeIdx === idx
                  ? "ring-2 ring-[#B8963E] ring-offset-1"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={imgUrl}
                alt={`${projectName} ${idx + 1}`}
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
