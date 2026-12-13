import Link from "next/link";
import { Suspense } from "react";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { queryProjects } from "@/lib/db";
import { deleteProjectAction } from "../../actions";

async function ProjectList() {
  const projects = await queryProjects();

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-left text-xs uppercase tracking-wider text-zinc-500">
            <th className="px-5 py-3 font-semibold">Project</th>
            <th className="px-5 py-3 font-semibold">Category</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            <th className="px-5 py-3 font-semibold">Location</th>
            <th className="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {projects.map((p) => (
            <tr key={p.slug} className="transition-colors hover:bg-zinc-800/50">
              <td className="px-5 py-3">
                <Link
                  href={`/admin/projects/${p.slug}`}
                  className="font-medium text-zinc-100 hover:text-amber-300"
                >
                  {p.title}
                </Link>
                <p className="font-mono text-[11px] text-zinc-500">/{p.slug}</p>
              </td>
              <td className="px-5 py-3 text-zinc-300">{p.category}</td>
              <td className="px-5 py-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    p.status === "Completed"
                      ? "bg-emerald-950 text-emerald-300"
                      : "bg-amber-950 text-amber-300"
                  }`}
                >
                  {p.status}
                </span>
              </td>
              <td className="px-5 py-3 text-zinc-400">{p.location}</td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    href={`/projects/${p.slug}`}
                    target="_blank"
                    className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                    title="View live page"
                  >
                    <ExternalLink className="size-4" />
                  </Link>
                  <Link
                    href={`/admin/projects/${p.slug}`}
                    className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                    title="Edit"
                  >
                    <Pencil className="size-4" />
                  </Link>
                  <form action={deleteProjectAction.bind(null, p.slug)}>
                    <button
                      type="submit"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-red-950/60 hover:text-red-400"
                      title="Delete (cannot be undone)"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-zinc-500">
                No projects yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminProjectsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Projects</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Case studies shown on the homepage, /projects and project detail pages.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400"
        >
          <Plus className="size-4" /> New project
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />
        }
      >
        <ProjectList />
      </Suspense>
    </div>
  );
}
