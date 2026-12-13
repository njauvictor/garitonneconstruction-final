import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });
import postgres from "postgres";
import type {
  Project,
  ProjectCategory,
  ProjectFAQ,
  ProjectGalleryImage,
  ProjectHighlight,
  ProjectStat,
  ProjectTestimonial,
} from "./projects";
import type { Service, ServiceFAQ, ServiceFeature } from "./services";

// ── Neon Postgres client ────────────────────────────────────────────
const connectionString = process.env.DATABASE_URL;

export const sql = connectionString
  ? postgres(connectionString, { prepare: false, max: 5 })
  : null;

// ── Schema ──────────────────────────────────────────────────────────
let schemaReady: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      if (!sql) throw new Error("DATABASE_URL is not set");
      await sql`
        CREATE TABLE IF NOT EXISTS projects (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL DEFAULT '',
          kicker TEXT NOT NULL DEFAULT '',
          category TEXT NOT NULL DEFAULT 'Commercial',
          client TEXT NOT NULL DEFAULT '',
          location TEXT NOT NULL DEFAULT '',
          year TEXT NOT NULL DEFAULT '',
          duration TEXT NOT NULL DEFAULT '',
          value TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'Completed',
          built_area TEXT NOT NULL DEFAULT '',
          tagline TEXT NOT NULL DEFAULT '',
          intro TEXT NOT NULL DEFAULT '',
          overview TEXT NOT NULL DEFAULT '',
          challenge TEXT NOT NULL DEFAULT '',
          solution TEXT NOT NULL DEFAULT '',
          impact TEXT NOT NULL DEFAULT '',
          hero_image TEXT NOT NULL DEFAULT '',
          gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
          stats JSONB NOT NULL DEFAULT '[]'::jsonb,
          scope JSONB NOT NULL DEFAULT '[]'::jsonb,
          key_highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
          faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
          testimonial JSONB,
          seo JSONB NOT NULL DEFAULT '{}'::jsonb,
          sort_order INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS services (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL DEFAULT '',
          kicker TEXT NOT NULL DEFAULT '',
          tagline TEXT NOT NULL DEFAULT '',
          intro TEXT NOT NULL DEFAULT '',
          hero_image TEXT NOT NULL DEFAULT '',
          gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
          points JSONB NOT NULL DEFAULT '[]'::jsonb,
          features JSONB NOT NULL DEFAULT '[]'::jsonb,
          faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
          icon TEXT NOT NULL DEFAULT '',
          seo JSONB NOT NULL DEFAULT '{}'::jsonb,
          sort_order INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS seo_pages (
          id SERIAL PRIMARY KEY,
          route TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL DEFAULT '',
          description TEXT NOT NULL DEFAULT '',
          keywords TEXT NOT NULL DEFAULT '',
          og_title TEXT NOT NULL DEFAULT '',
          og_description TEXT NOT NULL DEFAULT '',
          og_image TEXT NOT NULL DEFAULT '',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

// ── Row types ───────────────────────────────────────────────────────
export interface SeoFields {
  title?: string;
  description?: string;
  keywords?: string[] | string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface SeoPage {
  route: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

interface ProjectRow {
  id: number;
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
  built_area: string;
  tagline: string;
  intro: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string;
  hero_image: string;
  gallery: ProjectGalleryImage[];
  stats: ProjectStat[];
  scope: string[];
  key_highlights: ProjectHighlight[];
  faqs: ProjectFAQ[];
  testimonial: ProjectTestimonial | null;
  seo: SeoFields;
  sort_order: number;
}

interface ServiceRow {
  id: number;
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  intro: string;
  hero_image: string;
  gallery: string[];
  points: string[];
  features: ServiceFeature[];
  faqs: ServiceFAQ[];
  icon: string;
  seo: SeoFields;
  sort_order: number;
}

// ── Mappers ─────────────────────────────────────────────────────────
export function projectRowToProject(row: ProjectRow): Project {
  return {
    slug: row.slug,
    title: row.title,
    kicker: row.kicker,
    category: row.category as ProjectCategory,
    client: row.client,
    location: row.location,
    year: row.year,
    duration: row.duration,
    value: row.value,
    status: row.status as Project["status"],
    builtArea: row.built_area,
    tagline: row.tagline,
    intro: row.intro,
    overview: row.overview,
    challenge: row.challenge,
    solution: row.solution,
    impact: row.impact,
    heroImage: row.hero_image,
    gallery: row.gallery ?? [],
    stats: row.stats ?? [],
    scope: row.scope ?? [],
    keyHighlights: row.key_highlights ?? [],
    faqs: row.faqs ?? [],
    testimonial: row.testimonial ?? undefined,
    seo: row.seo ?? {},
    sortOrder: row.sort_order,
  };
}

export function serviceRowToService(row: ServiceRow): Service {
  return {
    slug: row.slug,
    title: row.title,
    kicker: row.kicker,
    tagline: row.tagline,
    intro: row.intro,
    heroImage: row.hero_image,
    gallery: row.gallery ?? [],
    points: row.points ?? [],
    features: row.features ?? [],
    faqs: row.faqs ?? [],
    icon: row.icon,
    seo: row.seo ?? {},
    sortOrder: row.sort_order,
  };
}

// ── Uncached queries (used by server actions / admin) ───────────────
export async function queryProjects(): Promise<Project[]> {
  if (!sql) return [];
  await ensureSchema();
  const rows = await sql<ProjectRow[]>`
    SELECT * FROM projects ORDER BY sort_order ASC, id ASC
  `;
  return rows.map(projectRowToProject);
}

export async function queryProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  if (!sql) return undefined;
  await ensureSchema();
  const rows = await sql<ProjectRow[]>`
    SELECT * FROM projects WHERE slug = ${slug} LIMIT 1
  `;
  return rows[0] ? projectRowToProject(rows[0]) : undefined;
}

export async function queryProjectIdBySlug(
  slug: string
): Promise<number | undefined> {
  if (!sql) return undefined;
  await ensureSchema();
  const rows = await sql<{ id: number }[]>`
    SELECT id FROM projects WHERE slug = ${slug} LIMIT 1
  `;
  return rows[0]?.id;
}

export async function queryServices(): Promise<Service[]> {
  if (!sql) return [];
  await ensureSchema();
  const rows = await sql<ServiceRow[]>`
    SELECT * FROM services ORDER BY sort_order ASC, id ASC
  `;
  return rows.map(serviceRowToService);
}

export async function queryServiceBySlug(
  slug: string
): Promise<Service | undefined> {
  if (!sql) return undefined;
  await ensureSchema();
  const rows = await sql<ServiceRow[]>`
    SELECT * FROM services WHERE slug = ${slug} LIMIT 1
  `;
  return rows[0] ? serviceRowToService(rows[0]) : undefined;
}

export async function querySeoPage(
  route: string
): Promise<SeoPage | undefined> {
  if (!sql) return undefined;
  await ensureSchema();
  const rows = await sql<SeoPage[]>`
    SELECT * FROM seo_pages WHERE route = ${route} LIMIT 1
  `;
  return rows[0];
}

export async function queryAllSeoPages(): Promise<SeoPage[]> {
  if (!sql) return [];
  await ensureSchema();
  return sql<SeoPage[]>`SELECT * FROM seo_pages ORDER BY route ASC`;
}

// ── Mutations ───────────────────────────────────────────────────────
export interface ProjectInput {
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
  testimonial?: ProjectTestimonial;
  seo?: SeoFields;
  sortOrder?: number;
}

export interface ServiceInput {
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
  seo?: SeoFields;
  sortOrder?: number;
}

export async function upsertProject(input: ProjectInput): Promise<number> {
  if (!sql) throw new Error("DATABASE_URL is not set");
  await ensureSchema();
  const rows = await sql<{ id: number }[]>`
    INSERT INTO projects (
      slug, title, kicker, category, client, location, year, duration,
      value, status, built_area, tagline, intro, overview, challenge,
      solution, impact, hero_image, gallery, stats, scope, key_highlights,
      faqs, testimonial, seo, sort_order, updated_at
    ) VALUES (
      ${input.slug}, ${input.title}, ${input.kicker}, ${input.category},
      ${input.client}, ${input.location}, ${input.year}, ${input.duration},
      ${input.value}, ${input.status}, ${input.builtArea}, ${input.tagline},
      ${input.intro}, ${input.overview}, ${input.challenge}, ${input.solution},
      ${input.impact}, ${input.heroImage},
      ${sql.json(input.gallery as never)}, ${sql.json(input.stats as never)},
      ${sql.json(input.scope as never)},
      ${sql.json(input.keyHighlights as never)},
      ${sql.json(input.faqs as never)},
      ${input.testimonial ? sql.json(input.testimonial as never) : null},
      ${sql.json((input.seo ?? {}) as never)}, ${input.sortOrder ?? 0}, now()
    )
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      kicker = EXCLUDED.kicker,
      category = EXCLUDED.category,
      client = EXCLUDED.client,
      location = EXCLUDED.location,
      year = EXCLUDED.year,
      duration = EXCLUDED.duration,
      value = EXCLUDED.value,
      status = EXCLUDED.status,
      built_area = EXCLUDED.built_area,
      tagline = EXCLUDED.tagline,
      intro = EXCLUDED.intro,
      overview = EXCLUDED.overview,
      challenge = EXCLUDED.challenge,
      solution = EXCLUDED.solution,
      impact = EXCLUDED.impact,
      hero_image = EXCLUDED.hero_image,
      gallery = EXCLUDED.gallery,
      stats = EXCLUDED.stats,
      scope = EXCLUDED.scope,
      key_highlights = EXCLUDED.key_highlights,
      faqs = EXCLUDED.faqs,
      testimonial = EXCLUDED.testimonial,
      seo = EXCLUDED.seo,
      sort_order = EXCLUDED.sort_order,
      updated_at = now()
    RETURNING id
  `;
  return rows[0].id;
}

export async function deleteProjectBySlug(slug: string): Promise<void> {
  if (!sql) return;
  await ensureSchema();
  await sql`DELETE FROM projects WHERE slug = ${slug}`;
}

export async function upsertService(input: ServiceInput): Promise<number> {
  if (!sql) throw new Error("DATABASE_URL is not set");
  await ensureSchema();
  const rows = await sql<{ id: number }[]>`
    INSERT INTO services (
      slug, title, kicker, tagline, intro, hero_image, gallery, points,
      features, faqs, icon, seo, sort_order, updated_at
    ) VALUES (
      ${input.slug}, ${input.title}, ${input.kicker}, ${input.tagline},
      ${input.intro}, ${input.heroImage},
      ${sql.json(input.gallery as never)}, ${sql.json(input.points as never)},
      ${sql.json(input.features as never)}, ${sql.json(input.faqs as never)},
      ${input.icon}, ${sql.json((input.seo ?? {}) as never)},
      ${input.sortOrder ?? 0}, now()
    )
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      kicker = EXCLUDED.kicker,
      tagline = EXCLUDED.tagline,
      intro = EXCLUDED.intro,
      hero_image = EXCLUDED.hero_image,
      gallery = EXCLUDED.gallery,
      points = EXCLUDED.points,
      features = EXCLUDED.features,
      faqs = EXCLUDED.faqs,
      icon = EXCLUDED.icon,
      seo = EXCLUDED.seo,
      sort_order = EXCLUDED.sort_order,
      updated_at = now()
    RETURNING id
  `;
  return rows[0].id;
}

export async function deleteServiceBySlug(slug: string): Promise<void> {
  if (!sql) return;
  await ensureSchema();
  await sql`DELETE FROM services WHERE slug = ${slug}`;
}

export async function upsertSeoPage(
  route: string,
  fields: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
  }
): Promise<void> {
  if (!sql) throw new Error("DATABASE_URL is not set");
  await ensureSchema();
  await sql`
    INSERT INTO seo_pages (route, title, description, keywords, og_title, og_description, og_image, updated_at)
    VALUES (${route}, ${fields.title}, ${fields.description}, ${fields.keywords}, ${fields.ogTitle}, ${fields.ogDescription}, ${fields.ogImage}, now())
    ON CONFLICT (route) DO UPDATE SET
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      keywords = EXCLUDED.keywords,
      og_title = EXCLUDED.og_title,
      og_description = EXCLUDED.og_description,
      og_image = EXCLUDED.og_image,
      updated_at = now()
  `;
}
