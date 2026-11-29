"use client";

import { useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiEdit2,
  FiImage,
  FiTrash2,
} from "react-icons/fi";
import { getFullImageUrl } from "@/clientApi/blogsApi";
import { useDeleteHeroMutation } from "@/features/heroes/useHeroesQueries";
import { HeroListItem } from "@/models/hero";

interface HeroesTableProps {
  heroes: HeroListItem[];
  isLoading: boolean;
  onEdit: (hero: HeroListItem) => void;
  onMove: (index: number, direction: "up" | "down") => void;
}

export default function HeroesTable({
  heroes,
  isLoading,
  onEdit,
  onMove,
}: HeroesTableProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const deleteMutation = useDeleteHeroMutation();

  function handleConfirmDelete(id: number) {
    deleteMutation.mutate(id, {
      onSettled: () => setConfirmDeleteId(null),
    });
  }

  if (isLoading) {
    return (
      <div className="flex h-72 w-full items-center justify-center rounded-2xl border border-[#E2E8F3] bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1B3A6B] border-t-transparent" />
          <p
            className="text-[13px] text-[#65706B]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Loading hero slides...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#E2E8F3] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F3] bg-[#F9F7F4]">
              <th className="w-32 px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#65706B]">
                Order
              </th>
              <th className="w-40 px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#65706B]">
                Preview
              </th>
              <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#65706B]">
                Title &amp; Description (EN)
              </th>
              <th className="w-48 px-5 py-4 text-right text-[12px] font-bold uppercase tracking-[0.08em] text-[#65706B]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F3]">
            {heroes.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-16 text-center text-[14px] text-[#65706B]"
                >
                  No hero slides configured. The homepage currently displays the default static banner. Click &quot;Add Hero Slide&quot; to upload one.
                </td>
              </tr>
            ) : (
              heroes.map((hero, index) => {
                const imgSrc = getFullImageUrl(hero.imageUrl);
                return (
                  <tr
                    key={hero.id}
                    className="transition-colors hover:bg-[#F0F3FA]/50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-[#D0D9EA] bg-[#F9F7F4] px-2 text-[12px] font-semibold text-[#1B3A6B]">
                          #{hero.displayOrder}
                        </span>
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => onMove(index, "up")}
                            title="Move up"
                            className="rounded border border-[#D0D9EA] bg-white p-1 text-[#1B3A6B] transition-colors hover:bg-[#F0F3FA] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <FiArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={index === heroes.length - 1}
                            onClick={() => onMove(index, "down")}
                            title="Move down"
                            className="rounded border border-[#D0D9EA] bg-white p-1 text-[#1B3A6B] transition-colors hover:bg-[#F0F3FA] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <FiArrowDown className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="relative h-16 w-28 overflow-hidden rounded-xl border border-[#D0D9EA] bg-[#F9F7F4]">
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={hero.title || `Hero ${hero.id}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#65706B]">
                            <FiImage className="h-5 w-5" />
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p
                        className="text-[14px] font-semibold text-[#202326]"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {hero.title || "Untitled Hero Slide"}
                      </p>
                      <p
                        className="mt-1 line-clamp-2 max-w-xl text-[12px] text-[#65706B]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {hero.description || "No description provided."}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {confirmDeleteId === hero.id ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={deleteMutation.isPending}
                            onClick={() => handleConfirmDelete(hero.id)}
                            className="rounded-lg bg-red-600 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg border border-[#D0D9EA] bg-white px-3 py-1.5 text-[12px] font-medium text-[#202326] hover:bg-[#F9F7F4]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEdit(hero)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D0D9EA] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1B3A6B] transition-colors hover:bg-[#F0F3FA]"
                          >
                            <FiEdit2 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(hero.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[12px] font-medium text-red-700 transition-colors hover:bg-red-100"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
