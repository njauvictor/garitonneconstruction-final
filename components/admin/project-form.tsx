"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";
import { saveProject } from "@/app/admin/actions";
import type { ProjectInput } from "@/lib/db";
import type {
  Project,
  ProjectCategory,
  ProjectFAQ,
  ProjectGalleryImage,
  ProjectHighlight,
  ProjectStat,
  ProjectTestimonial,
} from "@/lib/projects";
import ImagePicker from "./image-picker";
import { Field, TextInput, TextArea, Select, Section, IconBtn } from "./fields";

const CATEGORIES: ProjectCategory[] = [
  "Commercial",
  "Residential",
  "Civil & Infrastructure",
  "Industrial & Logistics",
  "Healthcare & Institutional",
];

const STATUSES = ["Completed", "Under Construction", "Phased Delivery"] as const;

interface FormState {
  slug: string;
  title: string;
  kicker: string;
  category: string;
  client: string;
  location: string;
  year: string;
  duration: string;
  value: string;
  status: string;
  builtArea: string;
  tagline: string;
  intro: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string;
  heroImage: string;
  gallery: ProjectGalleryImage[];
  stats: ProjectStat[];
  scope: string[];
  keyHighlights: ProjectHighlight[];
  faqs: ProjectFAQ[];
  testimonial: ProjectTestimonial;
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

function fromProject(p?: Project): FormState {
  return {
    slug: p?.slug ?? "",
    title: p?.title ?? "",
    kicker: p?.kicker ?? "",
    category: p?.category ?? "Commercial",
    client: p?.client ?? "",
    location: p?.location ?? "",
    year: p?.year ?? "",
    duration: p?.duration ?? "",
    value: p?.value ?? "",
    status: p?.status ?? "Completed",
    builtArea: p?.builtArea ?? "",
    tagline: p?.tagline ?? "",
    intro: p?.intro ?? "",
    overview: p?.overview ?? "",
    challenge: p?.challenge ?? "",
    solution: p?.solution ?? "",
    impact: p?.impact ?? "",
    heroImage: p?.heroImage ?? "",
    gallery: p?.gallery ?? [],
    stats: p?.stats ?? [],
    scope: p?.scope ?? [],
    keyHighlights: p?.keyHighlights ?? [],
    faqs: p?.faqs ?? [],
    testimonial: p?.testimonial ?? { quote: "", author: "", role: "", company: "" },
    seoTitle: p?.seo?.title ?? "",
    seoDescription: p?.seo?.description ?? "",
    seoKeywords: Array.isArray(p?.seo?.keywords)
      ? p.seo.keywords.join(", ")
      : (p?.seo?.keywords ?? ""),
    seoOgTitle: p?.seo?.ogTitle ?? "",
    seoOgDescription: p?.seo?.ogDescription ?? "",
    seoOgImage: p?.seo?.ogImage ?? "",
    sortOrder: p?.sortOrder ?? 0,
  };
}

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [f, setF] = useState<FormState>(() => fromProject(project));
  const originalSlug = project?.slug;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setF((prev) => ({ ...prev, [key]: value }));

  const hasTestimonial =
    f.testimonial.quote || f.testimonial.author || f.testimonial.role || f.testimonial.company;

  function toInput(): ProjectInput {
    return {
      slug: f.slug.trim(),
      title: f.title,
      kicker: f.kicker,
      category: f.category,
      client: f.client,
      location: f.location,
      year: f.year,
      duration: f.duration,
      value: f.value,
      status: f.status,
      builtArea: f.builtArea,
      tagline: f.tagline,
      intro: f.intro,
      overview: f.overview,
      challenge: f.challenge,
      solution: f.solution,
      impact: f.impact,
      heroImage: f.heroImage,
      gallery: f.gallery.filter((g) => g.src),
      stats: f.stats.filter((s) => s.label || s.value),
      scope: f.scope.map((s) => s.trim()).filter(Boolean),
      keyHighlights: f.keyHighlights.filter((h) => h.title || h.description),
      faqs: f.faqs.filter((x) => x.q || x.a),
      testimonial: hasTestimonial ? f.testimonial : undefined,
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
      setError("Slug is required (used in the URL /projects/<slug>).");
      return;
    }
    if (!f.title.trim()) {
      setError("Title is required.");
      return;
    }
    const input = toInput();
    startTransition(async () => {
      try {
        await saveProject(input, originalSlug);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* ── Basics ─────────────────────────────────────────────── */}
      <Section title="Basics">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" className="sm:col-span-2">
            <TextInput
              value={f.title}
              onChange={(e) => set("title", e.target.value)}
              required
              placeholder="Westlands Commercial Office Block"
            />
          </Field>
          <Field label="Slug (URL)">
            <div className="flex gap-2">
              <TextInput
                value={f.slug}
                onChange={(e) => set("slug", slugify(e.target.value))}
                required
                placeholder="westlands-commercial-office-block"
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
          <Field label="Kicker (small heading)">
            <TextInput
              value={f.kicker}
              onChange={(e) => set("kicker", e.target.value)}
              placeholder="Commercial Office & Retail Development"
            />
          </Field>
          <Field label="Category">
            <Select
              value={f.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Status">
            <Select
              value={f.status}
              onChange={(e) => set("status", e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Client">
            <TextInput
              value={f.client}
              onChange={(e) => set("client", e.target.value)}
              placeholder="Private Commercial Developers"
            />
          </Field>
          <Field label="Location">
            <TextInput
              value={f.location}
              onChange={(e) => set("location", e.target.value)}
              placeholder="Nairobi, Kenya"
            />
          </Field>
          <Field label="Year">
            <TextInput
              value={f.year}
              onChange={(e) => set("year", e.target.value)}
              placeholder="Completed 2025"
            />
          </Field>
          <Field label="Duration">
            <TextInput
              value={f.duration}
              onChange={(e) => set("duration", e.target.value)}
              placeholder="22 Months"
            />
          </Field>
          <Field label="Contract Value">
            <TextInput
              value={f.value}
              onChange={(e) => set("value", e.target.value)}
              placeholder="Turnkey Contract"
            />
          </Field>
          <Field label="Built Area / Scale">
            <TextInput
              value={f.builtArea}
              onChange={(e) => set("builtArea", e.target.value)}
              placeholder="14,500 m²"
            />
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

      {/* ── Content ────────────────────────────────────────────── */}
      <Section title="Content">
        <Field label="Tagline">
          <TextInput
            value={f.tagline}
            onChange={(e) => set("tagline", e.target.value)}
          />
        </Field>
        <Field label="Intro (hero paragraph)">
          <TextArea
            value={f.intro}
            onChange={(e) => set("intro", e.target.value)}
            rows={3}
          />
        </Field>
        <Field label="Overview">
          <TextArea
            value={f.overview}
            onChange={(e) => set("overview", e.target.value)}
          />
        </Field>
        <Field label="Challenge">
          <TextArea
            value={f.challenge}
            onChange={(e) => set("challenge", e.target.value)}
          />
        </Field>
        <Field label="Solution">
          <TextArea
            value={f.solution}
            onChange={(e) => set("solution", e.target.value)}
          />
        </Field>
        <Field label="Impact">
          <TextArea
            value={f.impact}
            onChange={(e) => set("impact", e.target.value)}
          />
        </Field>
      </Section>

      {/* ── Images ─────────────────────────────────────────────── */}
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
              onClick={() =>
                set("gallery", [...f.gallery, { src: "", caption: "", stage: "" }])
              }
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-amber-500/60"
            >
              <Plus className="size-3" /> Add image
            </button>
          </div>
          <div className="space-y-4">
            {f.gallery.map((g, i) => (
              <div
                key={i}
                className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">
                    Image {i + 1}
                  </span>
                  <IconBtn
                    danger
                    title="Remove"
                    onClick={() =>
                      set(
                        "gallery",
                        f.gallery.filter((_, idx) => idx !== i)
                      )
                    }
                  >
                    <Trash2 className="size-4" />
                  </IconBtn>
                </div>
                <ImagePicker
                  label="Image"
                  value={g.src}
                  onChange={(v) =>
                    set(
                      "gallery",
                      f.gallery.map((x, idx) =>
                        idx === i ? { ...x, src: v } : x
                      )
                    )
                  }
                />
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Field label="Caption">
                    <TextInput
                      value={g.caption}
                      onChange={(e) =>
                        set(
                          "gallery",
                          f.gallery.map((x, idx) =>
                            idx === i ? { ...x, caption: e.target.value } : x
                          )
                        )
                      }
                    />
                  </Field>
                  <Field label="Stage">
                    <TextInput
                      value={g.stage ?? ""}
                      onChange={(e) =>
                        set(
                          "gallery",
                          f.gallery.map((x, idx) =>
                            idx === i ? { ...x, stage: e.target.value } : x
                          )
                        )
                      }
                      placeholder="Structural Works"
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <Section title="Key stats (metric cards)">
        <div className="space-y-3">
          {f.stats.map((s, i) => (
            <div key={i} className="flex items-end gap-3">
              <Field label="Label" className="flex-1">
                <TextInput
                  value={s.label}
                  onChange={(e) =>
                    set(
                      "stats",
                      f.stats.map((x, idx) =>
                        idx === i ? { ...x, label: e.target.value } : x
                      )
                    )
                  }
                  placeholder="Gross Floor Area"
                />
              </Field>
              <Field label="Value" className="flex-1">
                <TextInput
                  value={s.value}
                  onChange={(e) =>
                    set(
                      "stats",
                      f.stats.map((x, idx) =>
                        idx === i ? { ...x, value: e.target.value } : x
                      )
                    )
                  }
                  placeholder="14,500 m²"
                />
              </Field>
              <IconBtn
                danger
                title="Remove"
                onClick={() => set("stats", f.stats.filter((_, idx) => idx !== i))}
              >
                <Trash2 className="size-4" />
              </IconBtn>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("stats", [...f.stats, { label: "", value: "" }])}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:border-amber-500/60"
          >
            <Plus className="size-3" /> Add stat
          </button>
        </div>
      </Section>

      {/* ── Scope ───────────────────────────────────────────────── */}
      <Section title="Scope of works (one per line)">
        <TextArea
          value={f.scope.join("\n")}
          onChange={(e) => set("scope", e.target.value.split("\n"))}
          rows={6}
          placeholder={"Architectural Design & Statutory Approvals\nStructural Engineering & Reinforced Concrete Frame"}
        />
      </Section>

      {/* ── Key highlights ──────────────────────────────────────── */}
      <Section title="Key highlights">
        <div className="space-y-4">
          {f.keyHighlights.map((h, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400">
                  Highlight {i + 1}
                </span>
                <IconBtn
                  danger
                  title="Remove"
                  onClick={() =>
                    set(
                      "keyHighlights",
                      f.keyHighlights.filter((_, idx) => idx !== i)
                    )
                  }
                >
                  <Trash2 className="size-4" />
                </IconBtn>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title">
                  <TextInput
                    value={h.title}
                    onChange={(e) =>
                      set(
                        "keyHighlights",
                        f.keyHighlights.map((x, idx) =>
                          idx === i ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                  />
                </Field>
                <Field label="Description">
                  <TextInput
                    value={h.description}
                    onChange={(e) =>
                      set(
                        "keyHighlights",
                        f.keyHighlights.map((x, idx) =>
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
              set("keyHighlights", [...f.keyHighlights, { title: "", description: "" }])
            }
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:border-amber-500/60"
          >
            <Plus className="size-3" /> Add highlight
          </button>
        </div>
      </Section>

      {/* ── FAQs ────────────────────────────────────────────────── */}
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

      {/* ── Testimonial ─────────────────────────────────────────── */}
      <Section title="Testimonial (optional)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Quote" className="sm:col-span-2">
            <TextArea
              rows={2}
              value={f.testimonial.quote}
              onChange={(e) =>
                set("testimonial", { ...f.testimonial, quote: e.target.value })
              }
            />
          </Field>
          <Field label="Author">
            <TextInput
              value={f.testimonial.author}
              onChange={(e) =>
                set("testimonial", { ...f.testimonial, author: e.target.value })
              }
              placeholder="Project Director"
            />
          </Field>
          <Field label="Role">
            <TextInput
              value={f.testimonial.role}
              onChange={(e) =>
                set("testimonial", { ...f.testimonial, role: e.target.value })
              }
              placeholder="Development Representative"
            />
          </Field>
          <Field label="Company">
            <TextInput
              value={f.testimonial.company}
              onChange={(e) =>
                set("testimonial", { ...f.testimonial, company: e.target.value })
              }
              placeholder="Commercial Real Estate Client"
            />
          </Field>
        </div>
      </Section>

      {/* ── SEO ─────────────────────────────────────────────────── */}
      <Section title="SEO (optional overrides)">
        <p className="text-xs text-zinc-500">
          Leave blank to auto-generate from the content above.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Meta title" className="sm:col-span-2">
            <TextInput
              value={f.seoTitle}
              onChange={(e) => set("seoTitle", e.target.value)}
              placeholder="Project Title | Garitonne Construction"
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
              placeholder="construction nairobi, commercial building…"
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

      {/* ── Submit ──────────────────────────────────────────────── */}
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
          {project ? "Save changes" : "Create project"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
