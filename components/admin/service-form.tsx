"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";
import { saveService } from "@/app/admin/actions";
import type { ServiceInput } from "@/lib/db";
import type {
  Service,
  ServiceFAQ,
  ServiceFeature,
} from "@/lib/services";
import ImagePicker from "./image-picker";
import { Field, TextInput, TextArea, Section, IconBtn } from "./fields";

const KNOWN_ICONS = [
  "Building2", "Home", "Shovel", "DraftingCompass", "Paintbrush",
  "ClipboardList", "Cog", "Route", "Droplets", "Landmark", "Zap",
  "Wrench", "PackageCheck", "Truck",
];

interface FormState {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  intro: string;
  heroImage: string;
  gallery: string[];
  points: string[];
  features: ServiceFeature[];
  faqs: ServiceFAQ[];
  icon: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoOgTitle: string;
  seoOgDescription: string;
  seoOgImage: string;
  sortOrder: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fromService(s?: Service): FormState {
  return {
    slug: s?.slug ?? "",
    title: s?.title ?? "",
    kicker: s?.kicker ?? "",
    tagline: s?.tagline ?? "",
    intro: s?.intro ?? "",
    heroImage: s?.heroImage ?? "",
    gallery: s?.gallery ?? [],
    points: s?.points ?? [],
    features: s?.features ?? [],
    faqs: s?.faqs ?? [],
    icon: s?.icon ?? "HardHat",
    seoTitle: s?.seo?.title ?? "",
    seoDescription: s?.seo?.description ?? "",
    seoKeywords: Array.isArray(s?.seo?.keywords)
      ? s.seo.keywords.join(", ")
      : (s?.seo?.keywords ?? ""),
    seoOgTitle: s?.seo?.ogTitle ?? "",
    seoOgDescription: s?.seo?.ogDescription ?? "",
    seoOgImage: s?.seo?.ogImage ?? "",
    sortOrder: s?.sortOrder ?? 0,
  };
}

export default function ServiceForm({ service }: { service?: Service }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [f, setF] = useState<FormState>(() => fromService(service));
  const originalSlug = service?.slug;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setF((prev) => ({ ...prev, [key]: value }));

  function toInput(): ServiceInput {
    return {
      slug: f.slug.trim(),
      title: f.title,
      kicker: f.kicker,
      tagline: f.tagline,
      intro: f.intro,
      heroImage: f.heroImage,
      gallery: f.gallery.filter(Boolean),
      points: f.points.map((p) => p.trim()).filter(Boolean),
      features: f.features.filter((x) => x.title || x.description),
      faqs: f.faqs.filter((x) => x.q || x.a),
      icon: f.icon,
      seo: {
        title: f.seoTitle || undefined,
        description: f.seoDescription || undefined,
        keywords: f.seoKeywords || undefined,
        ogTitle: f.seoOgTitle || undefined,
        ogDescription: f.seoOgDescription || undefined,
        ogImage: f.seoOgImage || undefined,
      },
      sortOrder: f.sortOrder,
    };
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!f.slug.trim()) {
      setError("Slug is required (used in the URL /services/<slug>).");
      return;
    }
    if (!f.title.trim()) {
      setError("Title is required.");
      return;
    }
    const input = toInput();
    startTransition(async () => {
      try {
        await saveService(input, originalSlug);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Section title="Basics">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" className="sm:col-span-2">
            <TextInput
              value={f.title}
              onChange={(e) => set("title", e.target.value)}
              required
              placeholder="General Building Construction"
            />
          </Field>
          <Field label="Slug (URL)">
            <div className="flex gap-2">
              <TextInput
                value={f.slug}
                onChange={(e) => set("slug", slugify(e.target.value))}
                required
                placeholder="general-building-construction"
                className="font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => set("slug", slugify(f.title))}
                className="shrink-0 rounded-lg border border-zinc-700 px-3 text-xs text-zinc-400 hover:border-amber-500/60 hover:text-white"
              >
                From title
              </button>
            </div>
          </Field>
          <Field label="Kicker">
            <TextInput
              value={f.kicker}
              onChange={(e) => set("kicker", e.target.value)}
              placeholder="Residential, commercial and industrial"
            />
          </Field>
          <Field label="Icon" hint="Lucide icon name used on cards.">
            <TextInput
              value={f.icon}
              onChange={(e) => set("icon", e.target.value)}
              list="service-icons"
              placeholder="Building2"
            />
            <datalist id="service-icons">
              {KNOWN_ICONS.map((i) => (
                <option key={i} value={i} />
              ))}
            </datalist>
          </Field>
          <Field label="Sort order" hint="Lower numbers appear first.">
            <TextInput
              type="number"
              value={f.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value) || 0)}
            />
          </Field>
        </div>
      </Section>

      <Section title="Content">
        <Field label="Tagline">
          <TextInput
            value={f.tagline}
            onChange={(e) => set("tagline", e.target.value)}
          />
        </Field>
        <Field label="Intro">
          <TextArea
            rows={5}
            value={f.intro}
            onChange={(e) => set("intro", e.target.value)}
          />
        </Field>
      </Section>

      <Section title="Images">
        <ImagePicker
          label="Hero image"
          value={f.heroImage}
          onChange={(v) => set("heroImage", v)}
        />
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Gallery ({f.gallery.length})
            </span>
            <button
              type="button"
              onClick={() => set("gallery", [...f.gallery, ""])}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-amber-500/60"
            >
              <Plus className="size-3" /> Add image
            </button>
          </div>
          <div className="space-y-3">
            {f.gallery.map((src, i) => (
              <div
                key={i}
                className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">
                    Image {i + 1}
                  </span>
                  <IconBtn
                    danger
                    title="Remove"
                    onClick={() =>
                      set("gallery", f.gallery.filter((_, idx) => idx !== i))
                    }
                  >
                    <Trash2 className="size-4" />
                  </IconBtn>
                </div>
                <ImagePicker
                  label=""
                  value={src}
                  onChange={(v) =>
                    set(
                      "gallery",
                      f.gallery.map((x, idx) => (idx === i ? v : x))
                    )
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Scope points (one per line)">
        <TextArea
          rows={6}
          value={f.points.join("\n")}
          onChange={(e) => set("points", e.target.value.split("\n"))}
          placeholder={"Residential houses, bungalows & maisonettes\nCommercial office blocks, shopping malls & retail centres"}
        />
      </Section>

      <Section title="Features / capabilities">
        <div className="space-y-4">
          {f.features.map((feat, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400">
                  Feature {i + 1}
                </span>
                <IconBtn
                  danger
                  title="Remove"
                  onClick={() =>
                    set("features", f.features.filter((_, idx) => idx !== i))
                  }
                >
                  <Trash2 className="size-4" />
                </IconBtn>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title">
                  <TextInput
                    value={feat.title}
                    onChange={(e) =>
                      set(
                        "features",
                        f.features.map((x, idx) =>
                          idx === i ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                  />
                </Field>
                <Field label="Description">
                  <TextInput
                    value={feat.description}
                    onChange={(e) =>
                      set(
                        "features",
                        f.features.map((x, idx) =>
                          idx === i ? { ...x, description: e.target.value } : x
                        )
                      )
                    }
                  />
                </Field>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              set("features", [...f.features, { title: "", description: "" }])
            }
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:border-amber-500/60"
          >
            <Plus className="size-3" /> Add feature
          </button>
        </div>
      </Section>

      <Section title="FAQs">
        <div className="space-y-4">
          {f.faqs.map((q, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400">
                  Question {i + 1}
                </span>
                <IconBtn
                  danger
                  title="Remove"
                  onClick={() =>
                    set("faqs", f.faqs.filter((_, idx) => idx !== i))
                  }
                >
                  <Trash2 className="size-4" />
                </IconBtn>
              </div>
              <div className="grid gap-3">
                <Field label="Question">
                  <TextInput
                    value={q.q}
                    onChange={(e) =>
                      set(
                        "faqs",
                        f.faqs.map((x, idx) =>
                          idx === i ? { ...x, q: e.target.value } : x
                        )
                      )
                    }
                  />
                </Field>
                <Field label="Answer">
                  <TextArea
                    rows={2}
                    value={q.a}
                    onChange={(e) =>
                      set(
                        "faqs",
                        f.faqs.map((x, idx) =>
                          idx === i ? { ...x, a: e.target.value } : x
                        )
                      )
                    }
                  />
                </Field>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("faqs", [...f.faqs, { q: "", a: "" }])}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:border-amber-500/60"
          >
            <Plus className="size-3" /> Add FAQ
          </button>
        </div>
      </Section>

      <Section title="SEO (optional overrides)">
        <p className="text-xs text-zinc-500">
          Leave blank to auto-generate from the content above.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Meta title" className="sm:col-span-2">
            <TextInput
              value={f.seoTitle}
              onChange={(e) => set("seoTitle", e.target.value)}
              placeholder="Service Title | Garitonne Construction"
            />
          </Field>
          <Field label="Meta description" className="sm:col-span-2">
            <TextArea
              rows={2}
              value={f.seoDescription}
              onChange={(e) => set("seoDescription", e.target.value)}
            />
          </Field>
          <Field label="Keywords (comma separated)" className="sm:col-span-2">
            <TextInput
              value={f.seoKeywords}
              onChange={(e) => set("seoKeywords", e.target.value)}
            />
          </Field>
          <Field label="OG title">
            <TextInput
              value={f.seoOgTitle}
              onChange={(e) => set("seoOgTitle", e.target.value)}
            />
          </Field>
          <Field label="OG image">
            <ImagePicker
              label=""
              value={f.seoOgImage}
              onChange={(v) => set("seoOgImage", v)}
            />
          </Field>
          <Field label="OG description" className="sm:col-span-2">
            <TextArea
              rows={2}
              value={f.seoOgDescription}
              onChange={(e) => set("seoOgDescription", e.target.value)}
            />
          </Field>
        </div>
      </Section>

      {error && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {error}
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
          {service ? "Save changes" : "Create service"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/services")}
          className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
