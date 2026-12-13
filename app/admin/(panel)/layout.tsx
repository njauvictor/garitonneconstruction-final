import Link from "next/link";
import { Suspense } from "react";
import { isAdminAuthenticated, adminLogout } from "../actions";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin | Garitonne Construction",
  robots: { index: false, follow: false },
};

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/seo", label: "SEO" },
];

async function AdminGate({ children }: { children: React.ReactNode }) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
          <Link href="/admin" className="text-lg font-bold tracking-tight">
            GC <span className="text-amber-400">Admin</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-xs text-zinc-400">
            <Link href="/" className="hover:text-white" target="_blank">
              View site ↗
            </Link>
            <form action={adminLogout}>
              <button className="rounded-lg border border-zinc-700 px-3 py-1.5 hover:bg-zinc-800">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-950">
          <div className="size-8 animate-spin rounded-full border-2 border-zinc-700 border-t-amber-400" />
        </div>
      }
    >
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
