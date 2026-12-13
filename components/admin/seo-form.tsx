"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Save, Loader2, Plus } from "lucide-react";
import { saveSeoPageAction } from "@/app/admin/actions";
import type { SeoPage } from "@/lib/db";
import ImagePicker from "./image-picker";
import { Field, TextInput, TextArea, Section } from "./fields";

const SUGGESTED_ROUTES = ["/", "/projects", "/services", "/contact"];

export default function SeoForm({ pages }: { pages: SeoPage[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const saved = searchParams.get("saved") === "1";

  const existingRoutes = pages.map((p) => p.route);
  const allRoutes = Array.from(
    new Set([...SUGGESTED_ROUTES, ...existingRoutes])
  ).sort();

  const [route, setRoute] = useState(allRoutes[0] ?? "/");
  const [customRoute, setCustomRoute] = useState("");
  const [addingRoute, setAddingRoute] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(
    saved ? "SEO settings saved." : null
  );

  const current =
    pages.find((p) => p.route === route) ??
    ({
      route,
      title: "",
      description: "",
      keywords: "",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
    } satisfies SeoPage);

  const [f, setF] = useState({
    title: current.title,
    description: current.description,
    keywords: current.keywords,
    ogTitle: current.ogTitle,
    ogDescription: current.ogDescription,
    ogImage: current.ogImage,
  });

  // Re-sync form when route selection changes
  function selectRoute(r: string) {
    setRoute(r);
    setAddingRoute(false);
    const p =
      pages.find((x) => x.route === r) ??
      ({
        route: r,
        title: "",
        description: "",
        keywords: "",
        ogTitle: "",
        ogDescription: "",
        ogImage: "",
      } satisfies SeoPage);
    setF({
      title: p.title,
      description: p.description,
      keywords: p.keywords,
      ogTitle: p.ogTitle,
      ogDescription: p.ogDescription,
      ogImage: p.ogImage,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const targetRoute = addingRoute ? customRoute.trim() : route;
    if (!targetRoute.startsWith("/")) {
      setError("Route must start with / (e.g. /about)");
      return;
    }
    startTransition(async () => {
      try {
        await saveSeoPageAction({ route: targetRoute, ...f });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Section title="Route">
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Page route" className="min-w-56 flex-1">
            <select
              value={addingRoute ? "__new__" : route}
              onChange={(e) => {
                if (e.target.value === "__new__") {
                  setAddingRoute(true);
                  setCustomRoute("");
                } else {
                  selectRoute(e.target.value);
                }
              }}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
            >
              {allRoutes.map((r) => (
                <option key={r} value={r}>
                  {r}
                  {existingRoutes.includes(r) ? "" : " (not saved yet)"}
                </option>
              ))}
              <option value="__new__">+ Custom route…</option>
            </select>
          </Field>
          {addingRoute && (
            <Field label="New route path" className="min-w-56 flex-1">
              <TextInput
                value={customRoute}
                onChange={(e) => setCustomRoute(e.target.value)}
                placeholder="/about"
                className="font-mono text-sm"
                autoFocus
              />
            </Field>
          )}
        </div>
      </Section>

      <Section title="Meta tags">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Meta title (SEO title)" className="sm:col-span-2">
            <TextInput
              value={f.title}
              onChange={(e) => setF({ ...f, title: e.target.value })}
              placeholder="Page Title | Garitonne Construction"
            />
          </Field>
          <Field label="Meta description" className="sm:col-span-2">
            <TextArea
              rows={3}
              value={f.description}
              onChange={(e) => setF({ ...f, description: e.target.value })}
              placeholder="150–160 characters ideal for Google snippets"
            />
          </Field>
          <Field label="Keywords (comma separated)" className="sm:col-span-2">
            <TextInput
              value={f.keywords}
              onChange={(e) => setF({ ...f, keywords: e.target.value })}
              placeholder="keyword one, keyword two, …"
            />
          </Field>
        </div>
      </Section>

      <Section title="Open Graph / Social">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="OG title">
            <TextInput
              value={f.ogTitle}
              onChange={(e) => setF({ ...f, ogTitle: e.target.value })}
            />
          </Field>
          <Field label="OG image">
            <ImagePicker
              label=""
              value={f.ogImage}
              onChange={(v) => setF({ ...f, ogImage: v })}
            />
          </Field>
          <Field label="OG description" className="sm:col-span-2">
            <TextArea
              rows={2}
              value={f.ogDescription}
              onChange={(e) => setF({ ...f, ogDescription: e.target.value })}
            />
          </Field>
        </div>
      </Section>

      {error && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}
      {message && !error && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-300">
          {message}
        </div>
      )}
      <div className="flex items-center gap-3 pb-8">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-400 disabled:opacity-50"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          Save SEO for {addingRoute ? customRoute || "new route" : route}
        </button>
        <button
          type="button"
          onClick={() => router.refresh()}
          className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
