import Link from "next/link";
import { Suspense } from "react";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { queryServices } from "@/lib/db";
import { deleteServiceAction } from "../../actions";

async function ServiceList() {
  const services = await queryServices();

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-left text-xs uppercase tracking-wider text-zinc-500">
            <th className="px-5 py-3 font-semibold">Service</th>
            <th className="px-5 py-3 font-semibold">Kicker</th>
            <th className="px-5 py-3 font-semibold">Icon</th>
            <th className="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {services.map((s) => (
            <tr key={s.slug} className="transition-colors hover:bg-zinc-800/50">
              <td className="px-5 py-3">
                <Link
                  href={`/admin/services/${s.slug}`}
                  className="font-medium text-zinc-100 hover:text-amber-300"
                >
                  {s.title}
                </Link>
                <p className="font-mono text-[11px] text-zinc-500">/{s.slug}</p>
              </td>
              <td className="px-5 py-3 text-zinc-400">{s.kicker}</td>
              <td className="px-5 py-3 font-mono text-xs text-zinc-500">
                {s.icon}
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    href={`/services/${s.slug}`}
                    target="_blank"
                    className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                    title="View live page"
                  >
                    <ExternalLink className="size-4" />
                  </Link>
                  <Link
                    href={`/admin/services/${s.slug}`}
                    className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                    title="Edit"
                  >
                    <Pencil className="size-4" />
                  </Link>
                  <form action={deleteServiceAction.bind(null, s.slug)}>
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
          {services.length === 0 && (
            <tr>
              <td colSpan={4} className="px-5 py-10 text-center text-zinc-500">
                No services yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminServicesPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Services</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Service detail pages and homepage service cards.
          </p>
        </div>
        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400"
        >
          <Plus className="size-4" /> New service
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />
        }
      >
        <ServiceList />
      </Suspense>
    </div>
  );
}
