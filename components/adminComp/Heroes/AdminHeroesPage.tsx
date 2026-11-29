"use client";

import { useEffect, useMemo, useState } from "react";
import { FiCheck, FiPlus, FiRotateCcw } from "react-icons/fi";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import {
  useHeroesQuery,
  useUpdateHeroDisplayOrderMutation,
} from "@/features/heroes/useHeroesQueries";
import { HeroListItem } from "@/models/hero";
import HeroFormDrawer from "./HeroFormDrawer";
import HeroesTable from "./HeroesTable";

export default function AdminHeroesPage() {
  const { data: heroesData, isLoading } = useHeroesQuery({
    Language: "en",
    PageNumber: 1,
    PageSize: 50,
  });

  const serverHeroes = useMemo(
    () =>
      [...(heroesData?.items ?? [])].sort(
        (a, b) => a.displayOrder - b.displayOrder
      ),
    [heroesData?.items]
  );

  const [orderedHeroes, setOrderedHeroes] = useState<HeroListItem[]>([]);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingHero, setEditingHero] = useState<HeroListItem | null>(null);

  useEffect(() => {
    setOrderedHeroes(serverHeroes);
    setHasOrderChanges(false);
  }, [serverHeroes]);

  const orderMutation = useUpdateHeroDisplayOrderMutation(() => {
    setHasOrderChanges(false);
  });

  function handleMove(index: number, direction: "up" | "down") {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= orderedHeroes.length) return;

    const updated = [...orderedHeroes];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);

    const renumbered = updated.map((item, idx) => ({
      ...item,
      displayOrder: idx + 1,
    }));

    setOrderedHeroes(renumbered);
    setHasOrderChanges(true);
  }

  function handleSaveOrder() {
    orderMutation.mutate({
      items: orderedHeroes.map((item, idx) => ({
        imageId: item.id,
        record: idx + 1,
      })),
    });
  }

  function handleResetOrder() {
    setOrderedHeroes(serverHeroes);
    setHasOrderChanges(false);
  }

  function handleOpenCreate() {
    setEditingHero(null);
    setIsDrawerOpen(true);
  }

  function handleOpenEdit(hero: HeroListItem) {
    setEditingHero(hero);
    setIsDrawerOpen(true);
  }

  return (
    <AdminShell>
      <div className="w-full space-y-8">
        <div>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B5FA6]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            HERO IMAGES CONTROLLER
          </p>
          <h1
            className="mt-1 text-[28px] font-semibold text-[#202326]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Home Hero Slides
          </h1>
          <p
            className="mt-1 text-[13px] text-[#65706B]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Manage the dynamic homepage hero banners, multilingual titles, and display order.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span
            className="text-[13px] font-semibold text-[#202326]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Configured Slides ({orderedHeroes.length})
          </span>

          <div className="flex flex-wrap items-center gap-3">
            {hasOrderChanges && (
              <>
                <button
                  type="button"
                  onClick={handleResetOrder}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D0D9EA] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#202326] transition-colors hover:bg-[#F9F7F4]"
                >
                  <FiRotateCcw className="h-4 w-4" />
                  <span>Reset Order</span>
                </button>
                <button
                  type="button"
                  disabled={orderMutation.isPending}
                  onClick={handleSaveOrder}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8963E] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#D4A843] disabled:opacity-60"
                >
                  <FiCheck className="h-4 w-4" />
                  <span>
                    {orderMutation.isPending ? "Saving..." : "Save Order"}
                  </span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <FiPlus className="h-4 w-4" />
              <span>Add Hero Slide</span>
            </button>
          </div>
        </div>

        <HeroesTable
          heroes={orderedHeroes}
          isLoading={isLoading}
          onEdit={handleOpenEdit}
          onMove={handleMove}
        />
      </div>

      <HeroFormDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        heroToEdit={editingHero}
        nextDisplayOrder={orderedHeroes.length + 1}
      />
    </AdminShell>
  );
}
