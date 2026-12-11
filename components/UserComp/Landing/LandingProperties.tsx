"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { usePublicProjectsQuery } from "@/features/projects/useProjectsQueries";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import { toUrlSlug } from "@/shared/utils/slug";
import type { ProjectItem } from "@/models/project";
import type { LandingCopy } from "./landingCopy";

interface LandingPropertiesProps {
  locale: string;
  copy: LandingCopy;
}

function getPrice(project: ProjectItem, locale: string) {
  const price = project.prices?.[0];
  if (!price?.minimumPrice) return null;

  const currency = (price.currency || "USD").toUpperCase();
  const symbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : currency === "GBP" ? "£" : currency === "EGP" ? "EGP " : `${currency} `;

  return `${symbol}${Number(price.minimumPrice).toLocaleString("en-US")}`;
}

export default function LandingProperties({
  locale,
  copy,
}: LandingPropertiesProps) {
  const { data, isLoading } = usePublicProjectsQuery({
    Language: locale,
    Currency: "USD",
    PageNumber: 1,
    PageSize: 6,
  });
  const projects = (data?.items || []).slice(0, 3);
  const isRtl = locale === "ar";

  return (
    <section id="featured-properties" className="scroll-mt-20 bg-[#F7F9FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className={`max-w-2xl ${isRtl ? "text-right" : "text-left"}`}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A88635]">
            {copy.featuredEyebrow}
          </p>
          <h2
            className="mt-3 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#172033] sm:text-[42px]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {copy.featuredHeading}
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#65706B]">
            {copy.featuredDescription}
          </p>
        </div>

        {isLoading ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-[24px] bg-[#E8EDF5]"
              />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const imageUrl = project.imageUrls?.[0]
                ? getFullProjectImageUrl(project.imageUrls[0])
                : "/projects.png";
              const price = getPrice(project, locale);
              return (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-[24px] border border-[#DFE6F0] bg-white shadow-[0_12px_40px_rgba(27,58,107,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(27,58,107,0.14)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EDF5]">
                    <Image
                      src={imageUrl || "/projects.png"}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {project.isFeature && (
                      <div className="absolute start-4 top-4 rounded-full bg-[#102A50]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                        {locale === "ar" ? "مميز" : "Featured"}
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3
                      className="text-[21px] font-bold leading-tight text-[#202326]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {project.name}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#65706B]">
                      <FiMapPin className="h-3.5 w-3.5 text-[#B8963E]" />
                      {project.locationName || "Hurghada, Red Sea"}
                    </p>

                    <div className="mt-5 border-y border-[#EDF1F6] py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#65706B]">
                        {copy.startingFrom}
                      </p>
                      <p className="mt-1 text-[20px] font-bold text-[#2B5FA6]">
                        {price || copy.priceOnRequest}
                      </p>
                    </div>

                    <div className="mt-4 flex min-h-10 items-start justify-between gap-3">
                      <p className="line-clamp-2 text-xs leading-5 text-[#65706B]">
                        {project.projectTypes?.map((item) => item.name).join(" · ") ||
                          "Flexible property options"}
                      </p>
                      {project.facilities?.length > 0 && (
                        <span className="shrink-0 rounded-full bg-[#EEF3FA] px-2.5 py-1 text-[10px] font-bold text-[#2B5FA6]">
                          {project.facilities.length}+
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/${locale}/projects/${toUrlSlug(project.name, project.id)}`}
                      className="mt-5 flex h-11 w-full items-center justify-between rounded-xl bg-[#1B3A6B] px-4 text-sm font-bold text-white transition-colors hover:bg-[#2B5FA6]"
                    >
                      <span>{copy.viewProject}</span>
                      <FiArrowUpRight
                        className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`}
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-[24px] border border-[#DFE6F0] bg-white px-6 py-14 text-center text-sm text-[#65706B]">
            Featured properties are currently being prepared.
          </div>
        )}
      </div>
    </section>
  );
}
