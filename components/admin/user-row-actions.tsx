"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2, ShieldCheck, User as UserIcon } from "lucide-react";
import { setUserRoleAction, deleteUserAction } from "@/app/admin/actions";

export function UserRoleSelect({
  userId,
  currentRole,
}: {
  userId: string;
  currentRole: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex items-center gap-2">
      <select
        defaultValue={currentRole}
        disabled={pending}
        onChange={(e) => {
          const role = e.target.value as "user" | "admin";
          startTransition(async () => {
            const res = await setUserRoleAction(userId, role);
            if (res?.error) {
              setError(res.error);
              e.target.value = currentRole;
            } else {
              setError(null);
              router.refresh();
            }
          });
        }}
        className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 focus:border-amber-500 focus:outline-none disabled:opacity-50"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      {error && <span className="text-[11px] text-red-400">{error}</span>}
    </div>
  );
}

export function DeleteUserButton({ userId }: { userId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Delete this user? This cannot be undone.")) return;
        startTransition(async () => {
          await deleteUserAction(userId);
        });
      }}
      className="rounded-md p-1.5 text-zinc-500 hover:bg-red-950/60 hover:text-red-400 disabled:opacity-50"
      title="Delete user"
    >
      <Trash2 className="size-4" />
    </button>
  );
}

export function RoleBadge({ role }: { role: string }) {
  const isAdmin = role
    .split(/[,\s]+/)
    .filter(Boolean)
    .includes("admin");
  return isAdmin ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-950 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
      <ShieldCheck className="size-3" /> Admin
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
      <UserIcon className="size-3" /> User
    </span>
  );
}
