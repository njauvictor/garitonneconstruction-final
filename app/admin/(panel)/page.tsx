import Link from "next/link";
import { Suspense } from "react";
import { FolderKanban, Wrench, FileSearch, Plus, Pencil } from "lucide-react";
import { queryProjects, queryServices, queryAllSeoPages } from "@/lib/db";

async function DashboardStats() {
  const [projects, services, seoPages] = await Promise.all([
    queryProjects(),
    queryServices(),
    queryAllSeoPages(),
  ]);

  const cards = [
    {
      title: "Projects",
      count: projects.length,
      href: "/admin/projects",
      icon: FolderKanban,
      description: "Case studies shown across the site",
    },
    {
      title: "Services",
      count: services.length,
      href: "/admin/services",
      icon: Wrench,
      description: "Service pages and homepage cards",
    },
    {
      title: "SEO Pages",
      count: seoPages.length,
      href: "/admin/seo",
      icon: FileSearch,
      description: "Titles, descriptions & OG data per route",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {cards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-amber-500/50"
        >
          <div className="flex items-center justify-between">
            <card.icon className="size-6 text-amber-400" />
            <span className="text-3xl font-extrabold text-white">
              {card.count}
            </span>
          </div>
          <h2 className="mt-4 font-bold text-white group-hover:text-amber-300">
            {card.title}
          </h2>
          <p className="mt-1 text-xs text-zinc-400">{card.description}</p>
        </Link>
      ))}
    </div>
  );
}

async function RecentProjects() {
  const projects = await queryProjects();
  return (
    <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
        <h2 className="font-bold text-white">All Projects</h2>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-400"
        >
          <Plus className="size-3.5" /> New project
        </Link>
      </div>
      <ul className="divide-y divide-zinc-800">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/admin/projects/${p.slug}`}
              className="flex items-center justify-between px-6 py-3 text-sm transition-colors hover:bg-zinc-800/60"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-zinc-100">{p.title}</p>
                <p className="text-xs text-zinc-500">/{p.slug}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {p.category}
                </span>
                <Pencil className="size-3.5 text-zinc-500" />
              </div>
            </Link>
          </li>
        ))}
        {projects.length === 0 && (
          <li className="px-6 py-8 text-center text-sm text-zinc-500">
            No projects yet — create your first one.
          </li>
        )}
      </ul>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-white">Dashboard</h1>
      <Suspense
        fallback={
          <div className="h-32 animate-pulse rounded-2xl bg-zinc-900" />
        }
      >
        <DashboardStats />
      </Suspense>
      <Suspense
        fallback={
          <div className="mt-10 h-48 animate-pulse rounded-2xl bg-zinc-900" />
        }
      >
        <RecentProjects />
      </Suspense>
    </div>
  );
}
