"use server";

import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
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
import { auth, isAuthConfigured } from "@/lib/auth/server";

// ── Admin authorization ─────────────────────────────────────────────
// Admin requires a signed-in Neon Auth (Better Auth) session with the
// "admin" role. ADMIN_EMAIL env var acts as a bootstrap override.
// If Neon Auth is not configured, admin falls back to open access
// (or ADMIN_PASSWORD if that legacy var is set — see isAdminAuthenticated).

export type SessionUser = {
  id: string;
  email?: string | null;
  name?: string | null;
  role?: unknown;
};

export async function getAdminSessionUser(): Promise<SessionUser | null> {
  if (!isAuthConfigured) return null;
  const { data: session } = await auth.getSession();
  return (session?.user as SessionUser | undefined) ?? null;
}

function hasAdminRole(user: SessionUser): boolean {
  const role = user.role;
  const roles = Array.isArray(role)
    ? role
    : String(role ?? "")
        .split(/[,\s]+/)
        .filter(Boolean);
  return roles.includes("admin");
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAuthConfigured) {
    // Fallback for environments without Neon Auth configured
    return !process.env.ADMIN_PASSWORD;
  }
  const user = await getAdminSessionUser();
  if (!user) return false;
  const allowed = process.env.ADMIN_EMAIL;
  if (allowed && user.email?.toLowerCase() === allowed.toLowerCase()) {
    return true;
  }
  return hasAdminRole(user);
}

async function assertAdmin() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized — please sign in at /auth");
  }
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
  await upsertProject(input);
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

// ── Users (Neon Auth admin API) ─────────────────────────────────────

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  banned?: boolean | null;
  emailVerified?: boolean | null;
  createdAt?: string | Date | null;
};

function authErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    const msg = (error as { message?: unknown }).message;
    if (typeof msg === "string" && msg) return msg;
  }
  return fallback;
}

export async function listAdminUsers(): Promise<{
  users: AdminUser[];
  error?: string;
}> {
  await assertAdmin();
  const { data, error } = await auth.admin.listUsers({
    query: { limit: 200, sortBy: "createdAt", sortDirection: "desc" },
  });
  if (error) {
    return { users: [], error: authErrorMessage(error, "Failed to load users") };
  }
  const payload = data as { users?: AdminUser[] } | AdminUser[] | null;
  const users = Array.isArray(payload) ? payload : (payload?.users ?? []);
  return { users };
}

export async function createUserAction(formData: FormData) {
  await assertAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "user") === "admin" ? "admin" : "user";

  if (!name || !email || password.length < 8) {
    redirect(`/admin/users?error=${encodeURIComponent("Name, email and a password of 8+ characters are required")}`);
  }

  const { error } = await auth.admin.createUser({
    name,
    email,
    password,
    role,
  });
  if (error) {
    redirect(
      `/admin/users?error=${encodeURIComponent(authErrorMessage(error, "Failed to create user"))}`
    );
  }
  redirect("/admin/users?created=1");
}

export async function setUserRoleAction(
  userId: string,
  role: "user" | "admin"
): Promise<{ error?: string }> {
  await assertAdmin();
  const me = await getAdminSessionUser();
  if (me?.id === userId && role !== "admin") {
    return { error: "You cannot remove your own admin role" };
  }
  const { error } = await auth.admin.setRole({ userId, role });
  if (error) {
    return { error: authErrorMessage(error, "Failed to update role") };
  }
  revalidatePath("/admin/users");
  return {};
}

export async function deleteUserAction(userId: string) {
  await assertAdmin();
  const me = await getAdminSessionUser();
  if (me?.id === userId) {
    redirect(
      `/admin/users?error=${encodeURIComponent("You cannot delete your own account")}`
    );
  }
  const { error } = await auth.admin.removeUser({ userId });
  if (error) {
    redirect(
      `/admin/users?error=${encodeURIComponent(authErrorMessage(error, "Failed to delete user"))}`
    );
  }
  redirect("/admin/users?deleted=1");
}
