"use client";

import { useRouter } from "next/navigation";
import { createAuthClient } from "@neon/auth/next";
import { LogOut } from "lucide-react";

const authClient = createAuthClient();

export function AdminLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 hover:bg-zinc-800"
    >
      <LogOut className="size-3.5" /> Log out
    </button>
  );
}
