"use client";

import { FiImage, FiUploadCloud } from "react-icons/fi";

interface HeroImagePickerProps {
  previewUrl: string;
  isEditing: boolean;
  onFileSelect: (file: File) => void;
}

export default function HeroImagePicker({
  previewUrl,
  isEditing,
  onFileSelect,
}: HeroImagePickerProps) {
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  }

  return (
    <div className="space-y-2">
      <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#65706B]">
        Hero Banner Image {isEditing ? "(Optional Replacement)" : "*"}
      </label>
      <label className="group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#D0D9EA] bg-[#F9F7F4] p-4 transition-colors hover:border-[#2B5FA6]">
        {previewUrl ? (
          <div className="relative h-48 w-full overflow-hidden rounded-xl">
            <img
              src={previewUrl}
              alt="Hero preview"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#1B3A6B]">
                <FiUploadCloud className="h-4 w-4" />
                Change Image
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#2B5FA6] shadow-xs">
              <FiImage className="h-6 w-6" />
            </div>
            <p className="text-[13px] font-semibold text-[#202326]">
              Click to upload hero image
            </p>
            <p className="text-[11px] text-[#65706B]">
              Recommended: landscape 1920x1080 or WebP/JPG
            </p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
    </div>
  );
}
