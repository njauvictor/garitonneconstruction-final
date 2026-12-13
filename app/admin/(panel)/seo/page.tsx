import { Suspense } from "react";
import SeoForm from "@/components/admin/seo-form";
import { queryAllSeoPages } from "@/lib/db";

async function SeoEditor() {
  const pages = await queryAllSeoPages();
  return <SeoForm pages={pages} />;
}

export default function AdminSeoPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-white">SEO settings</h1>
      <p className="mb-6 text-sm text-zinc-400">
        Meta titles, descriptions, keywords and Open Graph data for each page
        route. Project and service detail pages have their own SEO fields in
        their edit forms.
      </p>
      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />}
      >
        <SeoEditor />
      </Suspense>
    </div>
  );
}
