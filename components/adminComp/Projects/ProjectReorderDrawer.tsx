"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Reorder } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUp,
  FiMenu,
  FiRotateCcw,
  FiSave,
} from "react-icons/fi";
import { LuBuilding } from "react-icons/lu";
import AdminSlideDrawer from "@/components/adminComp/Common/AdminSlideDrawer";
import { getFullProjectImageUrl } from "@/clientApi/projectsApi";
import {
  useProjectsQuery,
  useReorderProjectsMutation,
} from "@/features/projects/useProjectsQueries";
import { ProjectItem, ProjectOrderItem } from "@/models/project";

interface ProjectReorderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function sortByDisplayOrder(items: ProjectItem[]): ProjectItem[] {
  return [...items].sort(
    (a, b) =>
      (a.displayOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
  );
}

function computeOrderSlots(items: ProjectItem[]): number[] {
  const numeric = items.map((p) => p.displayOrder);
  const allValid = numeric.every(
    (n) => typeof n === "number" && Number.isFinite(n) && n > 0
  );
  const uniqueCount = new Set(numeric).size;
  if (allValid && uniqueCount === items.length) {
    return (numeric as number[]).sort((a, b) => a - b);
  }
  return items.map((_, idx) => idx + 1);
}

export default function ProjectReorderDrawer({
  isOpen,
  onClose,
}: ProjectReorderDrawerProps) {
  const { data: projectsData, isLoading } = useProjectsQuery({
    Language: "en",
    Currency: "USD",
    IsLandingPage: true,
    PageNumber: 1,
    PageSize: 100,
  });

  const [orderedProjects, setOrderedProjects] = useState<ProjectItem[]>([]);
  const [slotOrders, setSlotOrders] = useState<number[]>([]);

  const serverProjects = useMemo(() => {
    const items = (projectsData?.items ?? []).filter(
      (p) => p.isLandingPage === true
    );
    return sortByDisplayOrder(items);
  }, [projectsData?.items]);

  useEffect(() => {
    if (!isOpen) return;
    setOrderedProjects(serverProjects);
    setSlotOrders(computeOrderSlots(serverProjects));
  }, [isOpen, serverProjects]);

  const isDirty = useMemo(() => {
    if (orderedProjects.length !== serverProjects.length) return false;
    return orderedProjects.some((proj, idx) => proj.id !== serverProjects[idx]?.id);
  }, [orderedProjects, serverProjects]);

  const reorderMutation = useReorderProjectsMutation(() => {
    onClose();
  });

  function moveProject(index: number, delta: -1 | 1) {
    const targetIndex = index + delta;
    if (targetIndex < 0 || targetIndex >= orderedProjects.length) return;
    setOrderedProjects((prev) => {
      const next = [...prev];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }

  function handleReset() {
    setOrderedProjects(serverProjects);
    setSlotOrders(computeOrderSlots(serverProjects));
  }

  function handleSave() {
    if (!isDirty || orderedProjects.length === 0) return;
    const projectOrders: ProjectOrderItem[] = orderedProjects.map((proj, idx) => ({
      projectId: proj.id,
      displayOrder: slotOrders[idx] ?? idx + 1,
    }));
    reorderMutation.mutate({ projectOrders });
  }

  return (
    <AdminSlideDrawer
      isOpen={isOpen}
      onClose={onClose}
      title="Landing Page Order"
      subtitle="Drag cards or use arrows to control which project appears first, second, and so on."
      maxWidthClass="max-w-2xl"
    >
      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#1B3A6B] border-t-transparent" />
        </div>
      ) : orderedProjects.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4] p-8 text-center text-[13px] text-[#65706B]">
          No projects are currently marked for the landing page. Enable{" "}
          <strong className="text-[#202326]">Landing Page</strong> on a project first.
        </div>
      ) : (
        <div className="flex h-full flex-col gap-4 pb-20">
          <div className="flex items-center justify-between rounded-xl border border-[#E2E8F3] bg-[#F9F7F4] px-4 py-2.5 text-[12px] text-[#65706B]">
            <span>
              <strong className="text-[#1B3A6B]">{orderedProjects.length}</strong>{" "}
              landing-page {orderedProjects.length === 1 ? "project" : "projects"} &bull; drag to reorder
            </span>
            {isDirty && (
              <span className="rounded-full bg-[#B8963E]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#8E6F24]">
                Unsaved changes
              </span>
            )}
          </div>

          <Reorder.Group
            axis="y"
            values={orderedProjects}
            onReorder={setOrderedProjects}
            className="space-y-2.5"
          >
            {orderedProjects.map((proj, idx) => {
              const coverImage =
                proj.images?.find((img) => img.isPrimary)?.imageUrl ||
                proj.images?.[0]?.imageUrl ||
                proj.imageUrls?.[0];
              const isFirst = idx === 0;
              const isLast = idx === orderedProjects.length - 1;

              return (
                <Reorder.Item
                  key={proj.id}
                  value={proj}
                  dragListener={!reorderMutation.isPending}
                  className="flex cursor-grab items-center justify-between gap-3 rounded-2xl border border-[#E2E8F3] bg-white p-3.5 shadow-2xs transition-colors hover:border-[#2B5FA6]/45 active:cursor-grabbing active:shadow-md"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <FiMenu
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#98A4B3]"
                    />
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                        isFirst
                          ? "bg-[#B8963E] text-white"
                          : "bg-[#1B3A6B] text-white"
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D0D9EA] bg-neutral-100">
                      {coverImage ? (
                        <Image
                          src={getFullProjectImageUrl(coverImage)}
                          alt={proj.name}
                          fill
                          draggable={false}
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#1B3A6B]/10 text-[#1B3A6B]">
                          <LuBuilding className="h-5 w-5" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#202326]">
                        {proj.name}
                      </p>
                      <p className="truncate text-[11px] text-[#65706B]">
                        {proj.locationName || "Location TBD"} &bull; Slot #
                        {slotOrders[idx] ?? idx + 1}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={isFirst || reorderMutation.isPending}
                      onClick={() => moveProject(idx, -1)}
                      aria-label={`Move ${proj.name} up`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D0D9EA] bg-white text-[#1B3A6B] transition-colors hover:bg-[#F0F3FA] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <FiArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={isLast || reorderMutation.isPending}
                      onClick={() => moveProject(idx, 1)}
                      aria-label={`Move ${proj.name} down`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D0D9EA] bg-white text-[#1B3A6B] transition-colors hover:bg-[#F0F3FA] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <FiArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                </Reorder.Item>
              );
            })}
          </Reorder.Group>

          <div className="sticky bottom-0 -mx-6 -mb-20 flex items-center justify-between gap-3 border-t border-[#E2E8F3] bg-white p-4">
            <button
              type="button"
              disabled={!isDirty || reorderMutation.isPending}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D9EA] px-3.5 py-2 text-[12px] font-semibold text-[#65706B] hover:bg-[#F7F9F8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiRotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={reorderMutation.isPending}
                onClick={onClose}
                className="rounded-xl border border-[#D0D9EA] px-4 py-2 text-[13px] font-semibold text-[#5A6561] hover:bg-[#F7F9F8]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!isDirty || reorderMutation.isPending}
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <FiSave className="h-4 w-4" />
                <span>{reorderMutation.isPending ? "Saving..." : "Save Order"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminSlideDrawer>
  );
}
