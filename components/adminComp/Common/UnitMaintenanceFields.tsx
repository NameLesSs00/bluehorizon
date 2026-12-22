"use client";

import { useEffect, useState } from "react";
import { FiDollarSign, FiTool } from "react-icons/fi";
import {
  MaintenanceFieldsPayload,
  MaintenanceType,
} from "@/models/resale";

interface UnitMaintenanceFieldsProps {
  value: MaintenanceFieldsPayload;
  onChange: (next: MaintenanceFieldsPayload) => void;
}

export default function UnitMaintenanceFields({
  value,
  onChange,
}: UnitMaintenanceFieldsProps) {
  const activeType = value.maintenanceType ?? MaintenanceType.OneTime;
  const isYearly = activeType === MaintenanceType.Yearly;

  const [draftOneTime, setDraftOneTime] = useState<number | null>(
    value.maintenanceTotalPrice
  );
  const [draftYearly, setDraftYearly] = useState<number | null>(
    value.maintenanceYearlyPrice
  );

  useEffect(() => {
    if (value.maintenanceTotalPrice !== null && value.maintenanceTotalPrice !== undefined) {
      setDraftOneTime(value.maintenanceTotalPrice);
    }
  }, [value.maintenanceTotalPrice]);

  useEffect(() => {
    if (value.maintenanceYearlyPrice !== null && value.maintenanceYearlyPrice !== undefined) {
      setDraftYearly(value.maintenanceYearlyPrice);
    }
  }, [value.maintenanceYearlyPrice]);

  function handleToggle(checked: boolean) {
    if (!checked) {
      onChange({
        isMaintenance: false,
        maintenanceType: null,
        maintenanceTotalPrice: null,
        maintenanceYearlyPrice: null,
      });
      return;
    }

    const nextType = value.maintenanceType ?? MaintenanceType.OneTime;
    if (nextType === MaintenanceType.Yearly) {
      onChange({
        isMaintenance: true,
        maintenanceType: MaintenanceType.Yearly,
        maintenanceTotalPrice: null,
        maintenanceYearlyPrice: draftYearly ?? 0,
      });
      return;
    }

    onChange({
      isMaintenance: true,
      maintenanceType: MaintenanceType.OneTime,
      maintenanceTotalPrice: draftOneTime ?? 0,
      maintenanceYearlyPrice: null,
    });
  }

  function handleTypeSelect(nextType: MaintenanceType) {
    if (nextType === MaintenanceType.Yearly) {
      onChange({
        isMaintenance: true,
        maintenanceType: MaintenanceType.Yearly,
        maintenanceTotalPrice: null,
        maintenanceYearlyPrice: draftYearly ?? 0,
      });
      return;
    }

    onChange({
      isMaintenance: true,
      maintenanceType: MaintenanceType.OneTime,
      maintenanceTotalPrice: draftOneTime ?? 0,
      maintenanceYearlyPrice: null,
    });
  }

  function handlePriceChange(raw: string) {
    const parsed = raw === "" ? null : Math.max(0, parseFloat(raw) || 0);
    if (isYearly) {
      setDraftYearly(parsed);
      onChange({
        isMaintenance: true,
        maintenanceType: MaintenanceType.Yearly,
        maintenanceTotalPrice: null,
        maintenanceYearlyPrice: parsed,
      });
      return;
    }

    setDraftOneTime(parsed);
    onChange({
      isMaintenance: true,
      maintenanceType: MaintenanceType.OneTime,
      maintenanceTotalPrice: parsed,
      maintenanceYearlyPrice: null,
    });
  }

  const activePriceValue = isYearly
    ? value.maintenanceYearlyPrice ?? ""
    : value.maintenanceTotalPrice ?? "";

  return (
    <div className="space-y-4 rounded-xl border border-[#E2E8F3] bg-[#F7F9F8] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2B5FA6]/10 text-[#2B5FA6]">
            <FiTool className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-[#202326]">
              Maintenance Fee
            </p>
            <p className="text-[11px] text-[#5A6561]">
              Enable if this unit has a one-time or yearly maintenance fee (USD)
            </p>
          </div>
        </div>

        <label className="relative inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            checked={value.isMaintenance}
            onChange={(e) => handleToggle(e.target.checked)}
            className="peer sr-only"
          />
          <div className="peer h-6 w-11 rounded-full bg-gray-300 peer-checked:bg-[#2B5FA6] peer-checked:after:translate-x-full peer-checked:after:border-white after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-['']" />
        </label>
      </div>

      {value.isMaintenance && (
        <div className="space-y-3 border-t border-[#E2E8F3] pt-3.5">
          <div>
            <label className="block text-[12px] font-semibold text-[#202326]">
              Maintenance Type *
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeSelect(MaintenanceType.OneTime)}
                className={`rounded-xl border px-3 py-2 text-[12px] font-semibold transition-colors ${
                  !isYearly
                    ? "border-[#2B5FA6] bg-[#2B5FA6] text-white shadow-xs"
                    : "border-[#D0D9EA] bg-white text-[#202326] hover:border-[#2B5FA6]/40"
                }`}
              >
                One-Time Payment
              </button>
              <button
                type="button"
                onClick={() => handleTypeSelect(MaintenanceType.Yearly)}
                className={`rounded-xl border px-3 py-2 text-[12px] font-semibold transition-colors ${
                  isYearly
                    ? "border-[#2B5FA6] bg-[#2B5FA6] text-white shadow-xs"
                    : "border-[#D0D9EA] bg-white text-[#202326] hover:border-[#2B5FA6]/40"
                }`}
              >
                Yearly Payment
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#202326]">
              {isYearly
                ? "Maintenance Yearly Price (USD) *"
                : "Maintenance Total Price (USD) *"}
            </label>
            <div className="relative mt-1">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#5A6561]">
                <FiDollarSign className="h-4 w-4" />
              </span>
              <input
                type="number"
                min={0}
                step={50}
                required
                value={activePriceValue}
                onChange={(e) => handlePriceChange(e.target.value)}
                placeholder={isYearly ? "e.g. 600" : "e.g. 5000"}
                className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-3.5 pl-9 text-[13px] text-[#202326] focus:border-[#2B5FA6] focus:outline-none"
              />
            </div>
            <p className="mt-1 text-[11px] text-[#5A6561]">
              Entered in USD. The backend automatically converts this fee to the selected display currency.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
