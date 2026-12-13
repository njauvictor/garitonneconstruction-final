import ServiceForm from "@/components/admin/service-form";

export default function NewServicePage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-white">New service</h1>
      <p className="mb-6 text-sm text-zinc-400">
        Fill in the details below. Images can be uploaded directly — they are
        stored in Neon object storage.
      </p>
      <ServiceForm />
    </div>
  );
}
