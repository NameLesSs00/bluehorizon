"use client";

import { FormEvent, useState } from "react";
import { FiEye, FiEyeOff, FiMail, FiUser } from "react-icons/fi";
import { toast } from "sonner";
import { useAddAdminMutation } from "@/features/admin/useAdminQueries";
import AdminSlideDrawer from "@/components/adminComp/Common/AdminSlideDrawer";

interface AddAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddAdminModal({ isOpen, onClose }: AddAdminModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const addAdminMutation = useAddAdminMutation(() => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    onClose();
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    addAdminMutation.mutate({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
    });
  }

  return (
    <AdminSlideDrawer
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Administrator"
      subtitle="Create credentials and grant dashboard access"
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="space-y-4 rounded-2xl border border-[#E2E8F3] bg-[#F9F7F4] p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B5FA6]">
            Administrator Account
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="add-admin-first-name"
                className="block text-[12px] font-semibold text-[#202326]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                First Name *
              </label>
              <div className="relative mt-1.5">
                <FiUser className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
                <input
                  id="add-admin-first-name"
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
                htmlFor="add-admin-last-name"
                className="block text-[12px] font-semibold text-[#202326]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Last Name *
              </label>
              <div className="relative mt-1.5">
                <FiUser className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
                <input
                  id="add-admin-last-name"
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
              htmlFor="add-admin-email"
              className="block text-[12px] font-semibold text-[#202326]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Email Address *
            </label>
            <div className="relative mt-1.5">
              <FiMail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA5A0]" />
              <input
                id="add-admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-3.5 pl-10 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                style={{ fontFamily: "var(--font-inter)" }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="add-admin-password"
              className="block text-[12px] font-semibold text-[#202326]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Password *
            </label>
            <div className="relative mt-1.5">
              <input
                id="add-admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-[#D0D9EA] bg-white py-2.5 pr-10 pl-3.5 text-[13px] text-[#202326] focus:border-[#1B3A6B] focus:outline-none"
                style={{ fontFamily: "var(--font-inter)" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#65706B] hover:text-[#202326]"
              >
                {showPassword ? (
                  <FiEyeOff className="h-4 w-4" />
                ) : (
                  <FiEye className="h-4 w-4" />
                )}
              </button>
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
            disabled={addAdminMutation.isPending}
            className="rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2B5FA6] disabled:opacity-65"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {addAdminMutation.isPending ? "Creating..." : "Create Admin"}
          </button>
        </div>
      </form>
    </AdminSlideDrawer>
  );
}
