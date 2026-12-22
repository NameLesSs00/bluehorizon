"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FiPlus, FiSearch } from "react-icons/fi";
import { LuBuilding } from "react-icons/lu";
import { toast } from "sonner";
import {
  getFullLocalizedProject,
  getFullProjectImageUrl,
  updateProject,
} from "@/clientApi/projectsApi";
import { PROJECTS_QUERY_KEY } from "@/features/projects/useProjectsQueries";
import { ProjectItem, UpdateProjectRequestDto } from "@/models/project";
import { showApiErrorToast } from "@/shared/utils/errorHandler";

export async function toggleProjectLandingFlag(
  projectId: number,
  isLandingPage: boolean
): Promise<void> {
  const details = await getFullLocalizedProject(projectId);
  const usdPrice = details.prices.find((p) => p.currency.toUpperCase() === "USD");
  const enName = details.name.en.trim();
  const enDesc = details.description.en.trim();

  const payload: UpdateProjectRequestDto = {
    id: projectId,
    name: {
      en: enName,
      ar: details.name.ar.trim() || enName,
      de: details.name.de.trim() || enName,
      ru: details.name.ru.trim() || enName,
    },
    description: {
      en: enDesc,
      ar: details.description.ar.trim() || enDesc,
      de: details.description.de.trim() || enDesc,
      ru: details.description.ru.trim() || enDesc,
    },
    locationId: details.locationId,
    isLandingPage,
    deliveryDate: details.deliveryDate,
    isFurniture: details.isFurniture,
    furnitureType: details.furnitureType,
    isFeature: details.isFeature,
    projectType: details.projectType ?? "TopSeller",
    isHotOffer: details.isHotOffer,
    startDateHotOffer: details.isHotOffer ? details.startDateHotOffer : null,
    endDateHotOffer: details.isHotOffer ? details.endDateHotOffer : null,
    projectTypeIds: details.projectTypeIds,
    facilityIds: details.facilityIds,
    minimumPriceUSD: usdPrice?.minimumPrice ?? 0,
    maximumPriceUSD: usdPrice?.maximumPrice ?? 0,
    prices: details.prices,
  };

  const res = await updateProject(payload);
  if (!res.success) {
    throw new Error(res.message || "Failed to update project");
  }
}

export function useToggleLandingFlagMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      projectId,
      isLandingPage,
    }: {
      projectId: number;
      isLandingPage: boolean;
    }) => {
      await toggleProjectLandingFlag(projectId, isLandingPage);
      return isLandingPage;
    },
    onSuccess: async (isLandingPage) => {
      toast.success(
        isLandingPage
          ? "Project added to landing page"
          : "Project removed from landing page"
      );
      await queryClient.invalidateQueries({
        queryKey: PROJECTS_QUERY_KEY,
        refetchType: "all",
      });
      queryClient.refetchQueries({
        queryKey: PROJECTS_QUERY_KEY,
        type: "active",
      });
    },
    onError: (error) => {
      showApiErrorToast(error);
    },
  });
}

interface LandingPageProjectPickerProps {
  availableProjects: ProjectItem[];
  disabled?: boolean;
  pendingProjectId: number | null;
  onAdd: (projectId: number) => void;
}

export default function LandingPageProjectPicker({
  availableProjects,
  disabled = false,
  pendingProjectId,
  onAdd,
}: LandingPageProjectPickerProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return availableProjects;
    return availableProjects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.locationName || "").toLowerCase().includes(q)
    );
  }, [availableProjects, search]);

  return (
    <div className="space-y-3 border-t border-[#E2E8F3] pt-5">
      <div>
        <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#1B3A6B]">
          Add Projects to Landing Page
        </h3>
        <p className="mt-0.5 text-[12px] text-[#65706B]">
          Select any project below to include it in the landing page display list.
        </p>
      </div>

      <div className="relative">
        <FiSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#65706B]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects by name or location..."
          className="w-full rounded-xl border border-[#D0D9EA] bg-[#F9F7F4] py-2 pr-3.5 pl-10 text-[13px] text-[#202326] outline-none transition-colors focus:border-[#2B5FA6] focus:bg-white"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-[#E2E8F3] bg-[#F9F7F4] p-4 text-center text-[12px] text-[#65706B]">
          {availableProjects.length === 0
            ? "All projects are already added to the landing page."
            : "No matching projects found."}
        </p>
      ) : (
        <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
          {filtered.map((proj) => {
            const coverImage =
              proj.images?.find((img) => img.isPrimary)?.imageUrl ||
              proj.images?.[0]?.imageUrl ||
              proj.imageUrls?.[0];
            const isAdding = pendingProjectId === proj.id;

            return (
              <div
                key={proj.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F3] bg-[#F9F7F4]/60 p-2.5 transition-colors hover:bg-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D0D9EA] bg-neutral-100">
                    {coverImage ? (
                      <Image
                        src={getFullProjectImageUrl(coverImage)}
                        alt={proj.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1B3A6B]/10 text-[#1B3A6B]">
                        <LuBuilding className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[#202326]">
                      {proj.name}
                    </p>
                    <p className="truncate text-[11px] text-[#65706B]">
                      {proj.locationName || "Location TBD"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={disabled || pendingProjectId !== null}
                  onClick={() => onAdd(proj.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#1B3A6B] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FiPlus className="h-3.5 w-3.5" />
                  <span>{isAdding ? "Adding..." : "Add"}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
