import { notFound } from "next/navigation";
import { Suspense } from "react";
import ServiceForm from "@/components/admin/service-form";
import { queryServiceBySlug } from "@/lib/db";

async function EditService({ slug }: { slug: string }) {
  const service = await queryServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceForm service={service} />;
}

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-white">Edit service</h1>
      <p className="mb-6 font-mono text-sm text-zinc-400">/{slug}</p>
      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />}
      >
        <EditService slug={slug} />
      </Suspense>
    </div>
  );
}
