import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProjectForm from "@/components/admin/project-form";
import { queryProjectBySlug } from "@/lib/db";

async function EditProject({ slug }: { slug: string }) {
  const project = await queryProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectForm project={project} />;
}

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-white">
        Edit project
      </h1>
      <p className="mb-6 font-mono text-sm text-zinc-400">/{slug}</p>
      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-2xl bg-zinc-900" />}
      >
        <EditProject slug={slug} />
      </Suspense>
    </div>
  );
}
