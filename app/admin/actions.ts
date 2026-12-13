"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import {
  upsertProject,
  upsertService,
  upsertSeoPage,
  deleteProjectBySlug,
  deleteServiceBySlug,
  type ProjectInput,
  type ServiceInput,
} from "@/lib/db";
import { CACHE_TAGS } from "@/lib/data";
import { uploadImage, isStorageConfigured } from "@/lib/s3";

// ── Optional admin gate ─────────────────────────────────────────────
// If ADMIN_PASSWORD is set in env, admin requires a session cookie.
// If unset, the panel is open (as requested: "no auth for now").

const SESSION_COOKIE = "gc_admin_session";

function expectedToken(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`gc-admin:${pw}`).digest("hex");
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const expected = expectedToken();
  if (!expected) return true;
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value === expected;
}

async function assertAdmin() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}

export async function adminLogin(formData: FormData) {
  const expected = expectedToken();
  if (!expected) redirect("/admin");
  const password = String(formData.get("password") || "");
  const token = createHash("sha256").update(`gc-admin:${password}`).digest("hex");
  if (token !== expected) {
    redirect("/admin/login?error=1");
  }
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function adminLogout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── Cache invalidation ──────────────────────────────────────────────
function invalidateProjects(oldSlug?: string, newSlug?: string) {
  updateTag(CACHE_TAGS.projects);
  revalidatePath("/");
  revalidatePath("/projects");
  if (oldSlug) revalidatePath(`/projects/${oldSlug}`);
  if (newSlug) revalidatePath(`/projects/${newSlug}`);
}

function invalidateServices(oldSlug?: string, newSlug?: string) {
  updateTag(CACHE_TAGS.services);
  revalidatePath("/");
  revalidatePath("/services");
  if (oldSlug) revalidatePath(`/services/${oldSlug}`);
  if (newSlug) revalidatePath(`/services/${newSlug}`);
}

function invalidateSeo(route?: string) {
  updateTag(CACHE_TAGS.seo);
  revalidatePath("/");
  if (route) revalidatePath(route);
}

// ── Image upload ────────────────────────────────────────────────────
export async function uploadImageAction(
  formData: FormData
): Promise<{ url: string | null; error?: string }> {
  await assertAdmin();
  if (!isStorageConfigured()) {
    return { url: null, error: "Storage is not configured (missing AWS_* env vars)" };
  }
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { url: null, error: "No file provided" };
  }
  try {
    const url = await uploadImage(file);
    return { url };
  } catch (err) {
    return { url: null, error: err instanceof Error ? err.message : "Upload failed" };
  }
}

// ── Projects ────────────────────────────────────────────────────────
export async function saveProject(input: ProjectInput, oldSlug?: string) {
  await assertAdmin();
  const id = await upsertProject(input);
  invalidateProjects(oldSlug, input.slug);
  redirect(`/admin/projects/${input.slug}?saved=1`);
}

export async function deleteProjectAction(slug: string) {
  await assertAdmin();
  await deleteProjectBySlug(slug);
  invalidateProjects(slug);
  redirect("/admin/projects?deleted=1");
}

// ── Services ────────────────────────────────────────────────────────
export async function saveService(input: ServiceInput, oldSlug?: string) {
  await assertAdmin();
  await upsertService(input);
  invalidateServices(oldSlug, input.slug);
  redirect(`/admin/services/${input.slug}?saved=1`);
}

export async function deleteServiceAction(slug: string) {
  await assertAdmin();
  await deleteServiceBySlug(slug);
  invalidateServices(slug);
  redirect("/admin/services?deleted=1");
}

// ── SEO pages ───────────────────────────────────────────────────────
export async function saveSeoPageAction(input: {
  route: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}) {
  await assertAdmin();
  await upsertSeoPage(input.route, input);
  invalidateSeo(input.route);
  redirect("/admin/seo?saved=1");
}
