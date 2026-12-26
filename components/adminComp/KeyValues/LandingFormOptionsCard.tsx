"use client";

import { useEffect, useState } from "react";
import { FiClock, FiDollarSign, FiPlus, FiSave, FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import {
  DEFAULT_PURCHASE_BUDGETS,
  DEFAULT_PURCHASE_TIMEFRAMES,
  LANDING_BUDGETS_KEY,
  LANDING_TIMEFRAMES_KEY,
  parseOptionsList,
} from "@/features/keyValues/useLandingFormOptions";
import {
  useCreateKeyValueMutation,
  useUpdateKeyValueMutation,
} from "@/features/keyValues/useKeyValuesQueries";
import { KeyValueItem } from "@/models/keyValue";

interface LandingFormOptionsCardProps {
  items: KeyValueItem[];
  isLoading: boolean;
}

export default function LandingFormOptionsCard({
  items,
  isLoading,
}: LandingFormOptionsCardProps) {
  const budgetRecord = items.find(
    (item) => item.key.toLowerCase().trim() === LANDING_BUDGETS_KEY
  );
  const timeframeRecord = items.find(
    (item) => item.key.toLowerCase().trim() === LANDING_TIMEFRAMES_KEY
  );

  const [budgets, setBudgets] = useState<string[]>(DEFAULT_PURCHASE_BUDGETS);
  const [timeframes, setTimeframes] = useState<string[]>(
    DEFAULT_PURCHASE_TIMEFRAMES
  );
  const [newBudget, setNewBudget] = useState("");
  const [newTimeframe, setNewTimeframe] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    setBudgets(parseOptionsList(budgetRecord?.value, DEFAULT_PURCHASE_BUDGETS));
    setTimeframes(
      parseOptionsList(timeframeRecord?.value, DEFAULT_PURCHASE_TIMEFRAMES)
    );
  }, [isLoading, budgetRecord?.value, timeframeRecord?.value]);

  const createMutation = useCreateKeyValueMutation();
  const updateMutation = useUpdateKeyValueMutation();

  function handleAddBudget() {
    const trimmed = newBudget.trim();
    if (!trimmed) {
      toast.error("Please enter a budget option before adding.");
      return;
    }
    setBudgets((prev) => [...prev, trimmed]);
    setNewBudget("");
    toast.success("Budget option added. Click Save Options to apply.");
  }

  function handleRemoveBudget(idx: number) {
    setBudgets((prev) => prev.filter((_, i) => i !== idx));
    toast.info("Budget option removed. Click Save Options to apply.");
  }

  function handleAddTimeframe() {
    const trimmed = newTimeframe.trim();
    if (!trimmed) {
      toast.error("Please enter a timeframe option before adding.");
      return;
    }
    setTimeframes((prev) => [...prev, trimmed]);
    setNewTimeframe("");
    toast.success("Timeframe option added. Click Save Options to apply.");
  }

  function handleRemoveTimeframe(idx: number) {
    setTimeframes((prev) => prev.filter((_, i) => i !== idx));
    toast.info("Timeframe option removed. Click Save Options to apply.");
  }

  async function saveKey(keyName: string, values: string[], existing?: KeyValueItem) {
    const serialized = JSON.stringify(values.map((v) => v.trim()).filter(Boolean));
    if (existing) {
      await updateMutation.mutateAsync({ id: existing.id, key: keyName, value: serialized });
    } else {
      await createMutation.mutateAsync({ key: keyName, value: serialized });
    }
  }

  async function handleSaveAll() {
    const cleanBudgets = budgets.map((v) => v.trim()).filter(Boolean);
    const cleanTimeframes = timeframes.map((v) => v.trim()).filter(Boolean);

    if (cleanBudgets.length === 0) {
      toast.error("Please keep at least one Purchase Budget option.");
      return;
    }
    if (cleanTimeframes.length === 0) {
      toast.error("Please keep at least one Purchase Timeframe option.");
      return;
    }

    setIsSaving(true);
    try {
      await saveKey(LANDING_BUDGETS_KEY, cleanBudgets, budgetRecord);
      await saveKey(LANDING_TIMEFRAMES_KEY, cleanTimeframes, timeframeRecord);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#E2E8F3] bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 border-b border-[#E2E8F3] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B5FA6]">
            LANDING PAGE FORM SETTINGS
          </p>
          <h2 className="mt-0.5 text-[18px] font-semibold text-[#202326]">
            Purchase Budgets (USD) &amp; Timeframes
          </h2>
          <p className="mt-0.5 text-[12px] text-[#65706B]">
            Customize the dropdown options shown in every landing page enquiry form and quiz.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving || isLoading}
          onClick={handleSaveAll}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:cursor-not-allowed disabled:opacity-55"
        >
          <FiSave className="h-4 w-4" />
          <span>{isSaving ? "Saving..." : "Save Options"}</span>
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Purchase Budgets */}
        <div className="space-y-3 rounded-xl border border-[#E2E8F3] bg-[#F9F7F4]/70 p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#1B3A6B]">
            <FiDollarSign className="h-4 w-4 text-[#B8963E]" />
            <span>Purchase Budget Options (USD) ({budgets.length})</span>
          </div>

          <div className="space-y-2">
            {budgets.map((val, idx) => (
              <div key={`budget-${idx}`} className="flex items-center gap-2">
                <input
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setBudgets((prev) =>
                      prev.map((item, i) => (i === idx ? e.target.value : item))
                    )
                  }
                  placeholder="e.g. $50,000 - $100,000"
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white px-3 py-2 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveBudget(idx)}
                  aria-label={`Remove budget option ${val}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 transition-colors hover:bg-red-50"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddBudget();
                }
              }}
              placeholder="Add new USD range (e.g. $500,000 - $750,000)"
              className="w-full rounded-xl border border-dashed border-[#B6C5DC] bg-white px-3 py-2 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddBudget}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-[#1B3A6B] bg-white px-3 text-[12px] font-semibold text-[#1B3A6B] transition-colors hover:bg-[#E5ECF6]"
            >
              <FiPlus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Purchase Timeframes */}
        <div className="space-y-3 rounded-xl border border-[#E2E8F3] bg-[#F9F7F4]/70 p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#1B3A6B]">
            <FiClock className="h-4 w-4 text-[#B8963E]" />
            <span>Purchase Timeframe Options ({timeframes.length})</span>
          </div>

          <div className="space-y-2">
            {timeframes.map((val, idx) => (
              <div key={`timeframe-${idx}`} className="flex items-center gap-2">
                <input
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setTimeframes((prev) =>
                      prev.map((item, i) => (i === idx ? e.target.value : item))
                    )
                  }
                  placeholder="e.g. Within 3-6 months"
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white px-3 py-2 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveTimeframe(idx)}
                  aria-label={`Remove timeframe option ${val}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 transition-colors hover:bg-red-50"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newTimeframe}
              onChange={(e) => setNewTimeframe(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTimeframe();
                }
              }}
              placeholder="Add new timeframe (e.g. Next year)"
              className="w-full rounded-xl border border-dashed border-[#B6C5DC] bg-white px-3 py-2 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddTimeframe}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-[#1B3A6B] bg-white px-3 text-[12px] font-semibold text-[#1B3A6B] transition-colors hover:bg-[#E5ECF6]"
            >
              <FiPlus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
