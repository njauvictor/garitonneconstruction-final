import { Suspense } from "react";
import { UserPlus } from "lucide-react";
import { listAdminUsers, createUserAction } from "../../actions";
import {
  UserRoleSelect,
  DeleteUserButton,
  RoleBadge,
} from "@/components/admin/user-row-actions";

export const metadata = {
  title: "Users | Admin",
  robots: { index: false, follow: false },
};

async function UserList({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string; deleted?: string }>;
}) {
  const { error, created, deleted } = await searchParams;
  const { users, error: loadError } = await listAdminUsers();

  return (
    <>
      {error && (
        <p className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-300">
          {error}
        </p>
      )}
      {created && (
        <p className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-sm text-emerald-300">
          User created successfully.
        </p>
      )}
      {deleted && (
        <p className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-sm text-emerald-300">
          User deleted.
        </p>
      )}
      {loadError && (
        <p className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-300">
          {loadError}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs uppercase tracking-wider text-zinc-500">
              <th className="px-5 py-3 font-semibold">User</th>
              <th className="px-5 py-3 font-semibold">Role</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold">Joined</th>
              <th className="px-5 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {users.map((u) => (
              <tr key={u.id} className="transition-colors hover:bg-zinc-800/50">
                <td className="px-5 py-3">
                  <p className="font-medium text-zinc-100">{u.name || "—"}</p>
                  <p className="text-xs text-zinc-500">{u.email}</p>
                </td>
                <td className="px-5 py-3">
                  <RoleBadge role={u.role || "user"} />
                </td>
                <td className="px-5 py-3">
                  {u.banned ? (
                    <span className="rounded-full bg-red-950 px-2.5 py-0.5 text-[11px] font-semibold text-red-300">
                      Banned
                    </span>
                  ) : u.emailVerified ? (
                    <span className="rounded-full bg-emerald-950 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      Verified
                    </span>
                  ) : (
                    <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-400">
                      Unverified
                    </span>
                  )}
                </td>
                <td className="px-5 py-3 text-xs text-zinc-400">
                  {u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString()
                    : "—"}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <UserRoleSelect userId={u.id} currentRole={u.role || "user"} />
                    <DeleteUserButton userId={u.id} />
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-zinc-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string; deleted?: string }>;
}) {
  const inputCls =
    "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-white">Users</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage admin panel accounts and their roles.
        </p>
      </div>

      <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
          <UserPlus className="size-4 text-amber-400" /> Add user
        </h2>
        <form action={createUserAction} className="grid gap-4 sm:grid-cols-2">
          <input name="name" placeholder="Full name" required className={inputCls} />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className={inputCls}
          />
          <input
            name="password"
            type="password"
            placeholder="Password (min. 8 characters)"
            required
            minLength={8}
            className={inputCls}
          />
          <select name="role" className={inputCls} defaultValue="user">
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400"
            >
              <UserPlus className="size-4" /> Create user
            </button>
          </div>
        </form>
      </div>

      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />}
      >
        <UserList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
