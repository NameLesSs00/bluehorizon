"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiMail, FiUser } from "react-icons/fi";
import { toast } from "sonner";
import { useAdminAuthStore } from "@/features/admin/useAdminAuthStore";
import { useUpdateAdminProfileMutation } from "@/features/admin/useAdminQueries";
import AdminSlideDrawer from "@/components/adminComp/Common/AdminSlideDrawer";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EditProfileModal({
  isOpen,
  onClose,
}: EditProfileModalProps) {
  const currentUser = useAdminAuthStore((state) => state.user);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (isOpen && currentUser) {
      const parts = (currentUser.fullName || "").trim().split(/\s+/);
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || "");
      setEmail(currentUser.email || "");
    }
  }, [isOpen, currentUser]);

  const updateProfileMutation = useUpdateAdminProfileMutation(() => {
    onClose();
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast.error("First name, last name, and email are required.");
      return;
    }

    updateProfileMutation.mutate({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phoneNumber: "00000000000",
    });
  }

  return (
    <AdminSlideDrawer
      isOpen={isOpen}
      onClose={onClose}
      title="Edit My Profile"
      subtitle="Update your administrator name and contact email"
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="space-y-4 rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4] p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B5FA6]">
            Personal Information
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-profile-firstname"
                className="block text-[12px] font-semibold text-[#202326]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                First Name *
              </label>
              <div className="relative mt-1.5">
                <FiUser className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
                <input
                  id="edit-profile-firstname"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-3.5 pl-10 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                  style={{ fontFamily: "var(--font-inter)" }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="edit-profile-lastname"
                className="block text-[12px] font-semibold text-[#202326]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Last Name *
              </label>
              <div className="relative mt-1.5">
                <FiUser className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
                <input
                  id="edit-profile-lastname"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-3.5 pl-10 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                  style={{ fontFamily: "var(--font-inter)" }}
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-profile-email"
              className="block text-[12px] font-semibold text-[#202326]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Email Address *
            </label>
            <div className="relative mt-1.5">
              <FiMail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
              <input
                id="edit-profile-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-3.5 pl-10 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                style={{ fontFamily: "var(--font-inter)" }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E2E8F3] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#D0D9EA] bg-white px-4 py-2.5 text-[13px] font-medium text-[#65706B] transition-colors hover:bg-[#F0F3FA]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={updateProfileMutation.isPending}
            className="rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:opacity-65"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </AdminSlideDrawer>
  );
}
