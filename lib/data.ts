import { cacheTag } from "next/cache";
import {
  queryProjects,
  queryProjectBySlug,
  queryServices,
  queryServiceBySlug,
  querySeoPage,
  queryAllSeoPages,
  type SeoPage,
} from "./db";
import type { Project } from "./projects";
import type { Service } from "./services";

export const CACHE_TAGS = {
  projects: "projects",
  services: "services",
  seo: "seo-pages",
} as const;

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  return queryProjects();
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  return queryProjectBySlug(slug);
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(CACHE_TAGS.services);
  return queryServices();
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | undefined> {
  "use cache";
  cacheTag(CACHE_TAGS.services);
  return queryServiceBySlug(slug);
}

export async function getSeoPage(route: string): Promise<SeoPage | undefined> {
  "use cache";
  cacheTag(CACHE_TAGS.seo);
  return querySeoPage(route);
}

export async function getAllSeoPages(): Promise<SeoPage[]> {
  "use cache";
  cacheTag(CACHE_TAGS.seo);
  return queryAllSeoPages();
}
