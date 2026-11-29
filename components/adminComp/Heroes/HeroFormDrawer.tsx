"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FiSave } from "react-icons/fi";
import { getFullImageUrl } from "@/clientApi/blogsApi";
import {
  useCreateHeroMutation,
  useHeroDetailQuery,
  useUpdateHeroMutation,
} from "@/features/heroes/useHeroesQueries";
import { HeroListItem, HeroLocalizedText } from "@/models/hero";
import AdminSlideDrawer from "@/components/adminComp/Common/AdminSlideDrawer";
import {
  EgyptFlag,
  GermanyFlag,
  RussiaFlag,
  UkFlag,
} from "@/components/adminComp/Common/LanguageFlags";
import HeroImagePicker from "./HeroImagePicker";

interface HeroFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  heroToEdit: HeroListItem | null;
  nextDisplayOrder: number;
}

const EMPTY_LOCALIZED: HeroLocalizedText = {
  en: "",
  de: "",
  ar: "",
  ru: "",
};

const LANGUAGE_FIELDS: Array<{
  key: keyof HeroLocalizedText;
  label: string;
  Flag: React.ComponentType<{ className?: string }>;
  dir?: "rtl" | "ltr";
}> = [
  { key: "en", label: "English", Flag: UkFlag },
  { key: "de", label: "German", Flag: GermanyFlag },
  { key: "ar", label: "Arabic", Flag: EgyptFlag, dir: "rtl" },
  { key: "ru", label: "Russian", Flag: RussiaFlag },
];

export default function HeroFormDrawer({
  isOpen,
  onClose,
  heroToEdit,
  nextDisplayOrder,
}: HeroFormDrawerProps) {
  const isEditing = Boolean(heroToEdit);

  const [title, setTitle] = useState<HeroLocalizedText>(EMPTY_LOCALIZED);
  const [description, setDescription] =
    useState<HeroLocalizedText>(EMPTY_LOCALIZED);
  const [displayOrder, setDisplayOrder] = useState<number>(nextDisplayOrder);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const { data: detailData, isLoading: isLoadingDetail } = useHeroDetailQuery(
    heroToEdit?.id ?? null,
    isOpen && isEditing
  );

  useEffect(() => {
    if (!isOpen) return;

    if (heroToEdit) {
      setTitle({
        en: detailData?.title?.en ?? heroToEdit.title ?? "",
        de: detailData?.title?.de ?? "",
        ar: detailData?.title?.ar ?? "",
        ru: detailData?.title?.ru ?? "",
      });
      setDescription({
        en: detailData?.description?.en ?? heroToEdit.description ?? "",
        de: detailData?.description?.de ?? "",
        ar: detailData?.description?.ar ?? "",
        ru: detailData?.description?.ru ?? "",
      });
      setDisplayOrder(detailData?.displayOrder ?? heroToEdit.displayOrder ?? 1);
      setImageFile(null);
      setPreviewUrl(
        getFullImageUrl(detailData?.imageUrl ?? heroToEdit.imageUrl)
      );
    } else {
      setTitle(EMPTY_LOCALIZED);
      setDescription(EMPTY_LOCALIZED);
      setDisplayOrder(nextDisplayOrder);
      setImageFile(null);
      setPreviewUrl("");
    }
  }, [isOpen, heroToEdit, detailData, nextDisplayOrder]);

  useEffect(() => {
    if (!imageFile) return;
    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const createMutation = useCreateHeroMutation(onClose);
  const updateMutation = useUpdateHeroMutation(onClose);
  const isSaving = createMutation.isPending || updateMutation.isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isEditing && !imageFile) {
      toast.error("Please select a hero image to upload.");
      return;
    }

    const trimmedTitle: HeroLocalizedText = {
      en: title.en.trim(),
      de: title.de.trim(),
      ar: title.ar.trim(),
      ru: title.ru.trim(),
    };
    const trimmedDesc: HeroLocalizedText = {
      en: description.en.trim(),
      de: description.de.trim(),
      ar: description.ar.trim(),
      ru: description.ru.trim(),
    };

    if (!trimmedTitle.en) {
      toast.error("Please enter the English hero title.");
      return;
    }

    const payloadCommon = {
      title: {
        en: trimmedTitle.en,
        de: trimmedTitle.de || trimmedTitle.en,
        ar: trimmedTitle.ar || trimmedTitle.en,
        ru: trimmedTitle.ru || trimmedTitle.en,
      },
      description: {
        en: trimmedDesc.en,
        de: trimmedDesc.de || trimmedDesc.en,
        ar: trimmedDesc.ar || trimmedDesc.en,
        ru: trimmedDesc.ru || trimmedDesc.en,
      },
      displayOrder: Math.max(1, Number(displayOrder) || 1),
    };

    if (isEditing && heroToEdit) {
      updateMutation.mutate({
        id: heroToEdit.id,
        image: imageFile,
        ...payloadCommon,
      });
    } else if (imageFile) {
      createMutation.mutate({
        image: imageFile,
        ...payloadCommon,
      });
    }
  }

  return (
    <AdminSlideDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Hero Slide" : "Add Hero Slide"}
      subtitle="Upload a high-resolution banner image and multilingual copy for the homepage hero."
      maxWidthClass="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 p-6">
        {isEditing && isLoadingDetail && (
          <div className="rounded-xl border border-[#D0D9EA] bg-[#F9F7F4] px-4 py-2.5 text-[12px] text-[#65706B]">
            Loading localized slide details...
          </div>
        )}

        {/* Image Upload & Preview */}
        <HeroImagePicker
          previewUrl={previewUrl}
          isEditing={isEditing}
          onFileSelect={setImageFile}
        />

        {/* Display Order */}
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#65706B]">
            Display Order
          </label>
          <input
            type="number"
            min={1}
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
            className="w-32 rounded-xl border border-[#D0D9EA] bg-white px-3.5 py-2.5 text-[13px] text-[#202326] outline-none focus:border-[#2B5FA6]"
          />
        </div>

        {/* Multilingual Title & Description */}
        <div className="space-y-4">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#1B3A6B]">
            Localized Content (4 Languages)
          </h3>

          {LANGUAGE_FIELDS.map(({ key, label, Flag, dir }) => (
            <div
              key={key}
              className="space-y-3 rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4] p-4"
            >
              <div className="flex items-center gap-2">
                <Flag className="h-4 w-5 shrink-0 rounded-xs" />
                <span className="text-[12px] font-semibold text-[#202326]">
                  {label} {key === "en" ? "*" : ""}
                </span>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#65706B]">
                  Title ({label})
                </label>
                <input
                  type="text"
                  dir={dir}
                  value={title[key]}
                  onChange={(e) =>
                    setTitle((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  placeholder={`Enter hero heading in ${label}...`}
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white px-3.5 py-2 text-[13px] text-[#202326] outline-none focus:border-[#2B5FA6]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#65706B]">
                  Description ({label})
                </label>
                <textarea
                  rows={2}
                  dir={dir}
                  value={description[key]}
                  onChange={(e) =>
                    setDescription((prev) => ({
                      ...prev,
                      [key]: e.target.value,
                    }))
                  }
                  placeholder={`Enter hero subtitle in ${label}...`}
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white px-3.5 py-2 text-[13px] text-[#202326] outline-none focus:border-[#2B5FA6]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-[#E2E8F3] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#D0D9EA] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#202326] transition-colors hover:bg-[#F9F7F4]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:opacity-60"
          >
            <FiSave className="h-4 w-4" />
            <span>
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Slide"}
            </span>
          </button>
        </div>
      </form>
    </AdminSlideDrawer>
  );
}
