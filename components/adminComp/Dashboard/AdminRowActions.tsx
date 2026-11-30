"use client";

import { useState } from "react";
import { FiShield, FiShieldOff, FiTrash2 } from "react-icons/fi";
import { AdminUserItem } from "@/models/admin";
import {
  useDeleteAdminMutation,
  useDemoteToAdminMutation,
  usePromoteToSuperAdminMutation,
} from "@/features/admin/useAdminQueries";

interface AdminRowActionsProps {
  admin: AdminUserItem;
  isCurrentUser: boolean;
  isAdminSuperAdmin: boolean;
  canManageRoles: boolean;
}

type ConfirmAction = "delete" | "promote" | "demote" | null;

export default function AdminRowActions({
  admin,
  isCurrentUser,
  isAdminSuperAdmin,
  canManageRoles,
}: AdminRowActionsProps) {
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const deleteAdminMutation = useDeleteAdminMutation();
  const promoteMutation = usePromoteToSuperAdminMutation();
  const demoteMutation = useDemoteToAdminMutation();

  const isMutating =
    deleteAdminMutation.isPending ||
    promoteMutation.isPending ||
    demoteMutation.isPending;

  function handleConfirm() {
    if (isCurrentUser) return;

    if (confirmAction === "delete") {
      deleteAdminMutation.mutate(admin.id, {
        onSettled: () => setConfirmAction(null),
      });
    } else if (confirmAction === "promote" && canManageRoles) {
      promoteMutation.mutate(admin.id, {
        onSettled: () => setConfirmAction(null),
      });
    } else if (confirmAction === "demote" && canManageRoles) {
      demoteMutation.mutate(admin.id, {
        onSettled: () => setConfirmAction(null),
      });
    }
  }

  if (confirmAction) {
    const confirmStyles =
      confirmAction === "delete"
        ? "bg-red-600 hover:bg-red-700"
        : confirmAction === "promote"
          ? "bg-[#1B3A6B] hover:bg-[#2B5FA6]"
          : "bg-amber-600 hover:bg-amber-700";

    const confirmLabel =
      confirmAction === "delete"
        ? deleteAdminMutation.isPending
          ? "Deleting..."
          : "Confirm Delete"
        : confirmAction === "promote"
          ? promoteMutation.isPending
            ? "Promoting..."
            : "Confirm Promote"
          : demoteMutation.isPending
            ? "Demoting..."
            : "Confirm Demote";

    return (
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          disabled={isMutating}
          onClick={handleConfirm}
          className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white transition-colors disabled:opacity-50 ${confirmStyles}`}
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {confirmLabel}
        </button>
        <button
          type="button"
          disabled={isMutating}
          onClick={() => setConfirmAction(null)}
          className="rounded-lg border border-[#D0D9EA] px-2.5 py-1.5 text-[12px] font-medium text-[#65706B] hover:bg-[#F0F3FA] disabled:opacity-50"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center justify-end gap-2">
      {canManageRoles &&
        (isAdminSuperAdmin ? (
          <button
            type="button"
            onClick={() => setConfirmAction("demote")}
            disabled={isCurrentUser}
            title={
              isCurrentUser
                ? "Cannot change your own role"
                : "Demote Super Admin to Admin"
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-[12px] font-medium text-amber-700 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <FiShieldOff className="h-3.5 w-3.5" />
            <span>Demote</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmAction("promote")}
            disabled={isCurrentUser}
            title={
              isCurrentUser
                ? "Cannot change your own role"
                : "Promote Admin to Super Admin"
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D0D9EA] bg-[#F0F3FA] px-3 py-1.5 text-[12px] font-medium text-[#1B3A6B] transition-colors hover:bg-[#E2E8F3] disabled:cursor-not-allowed disabled:opacity-40"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <FiShield className="h-3.5 w-3.5" />
            <span>Promote</span>
          </button>
        ))}

      <button
        type="button"
        onClick={() => setConfirmAction("delete")}
        disabled={isCurrentUser}
        title={
          isCurrentUser
            ? "Cannot delete your own active session"
            : "Delete administrator"
        }
        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-[12px] font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        <FiTrash2 className="h-3.5 w-3.5" />
        <span>Delete</span>
      </button>
    </div>
  );
}
