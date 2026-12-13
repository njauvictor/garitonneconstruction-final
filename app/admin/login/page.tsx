import { redirect } from "next/navigation";
import { isAdminAuthenticated, adminLogin } from "../actions";

export const metadata = {
  title: "Admin Login | Garitonne Construction",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }
  const { error } = await searchParams;
  const authConfigured = Boolean(process.env.ADMIN_PASSWORD);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="text-xl font-bold text-white">Garitonne Admin</h1>
        <p className="mt-1 text-sm text-zinc-400">
          {authConfigured
            ? "Enter the admin password to continue."
            : "No ADMIN_PASSWORD is set — the panel is currently open."}
        </p>

        {authConfigured ? (
          <form action={adminLogin} className="mt-6 space-y-4">
            <input
              type="password"
              name="password"
              placeholder="Admin password"
              required
              autoFocus
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
            />
            {error && (
              <p className="text-xs text-red-400">Incorrect password.</p>
            )}
            <button className="w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-400">
              Sign in
            </button>
          </form>
        ) : (
          <a
            href="/admin"
            className="mt-6 block w-full rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-400"
          >
            Open admin panel
          </a>
        )}
      </div>
    </div>
  );
}
