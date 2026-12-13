import type { Metadata } from "next";
import type { SeoFields, SeoPage } from "./db";

export const SITE_URL = "https://garitonneconstruction.co.ke";
export const SITE_NAME = "Garitonne Construction";

export const DEFAULT_OG_IMAGE = "/Building on Construction.webp";

function toKeywordArray(keywords?: string[] | string): string[] | undefined {
  if (!keywords) return undefined;
  if (Array.isArray(keywords)) return keywords.filter(Boolean);
  return keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
}

/**
 * Build a full Metadata object from SEO fields.
 * `path` is the route path used for the canonical/OG url.
 */
export function buildMetadata(opts: {
  path: string;
  title?: string;
  description?: string;
  keywords?: string[] | string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  type?: "website" | "article";
  fallbackTitle: string;
  fallbackDescription: string;
}): Metadata {
  const title = opts.title || opts.fallbackTitle;
  const description = opts.description || opts.fallbackDescription;
  const keywords = toKeywordArray(opts.keywords);
  const ogTitle = opts.ogTitle || title;
  const ogDescription = opts.ogDescription || description;
  const ogImage = opts.ogImage || DEFAULT_OG_IMAGE;
  const url = `${SITE_URL}${opts.path}`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
      locale: "en_KE",
      type: opts.type ?? "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

/** Metadata for a static route backed by the seo_pages table. */
export function metadataFromSeoPage(
  seo: SeoPage | undefined,
  path: string,
  fallbackTitle: string,
  fallbackDescription: string
): Metadata {
  return buildMetadata({
    path,
    title: seo?.title,
    description: seo?.description,
    keywords: seo?.keywords,
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    ogImage: seo?.ogImage,
    fallbackTitle,
    fallbackDescription,
  });
}

/** Metadata for a project/service detail page. */
export function metadataFromSeoFields(
  seo: SeoFields | undefined,
  path: string,
  fallbackTitle: string,
  fallbackDescription: string,
  opts?: { type?: "website" | "article" }
): Metadata {
  return buildMetadata({
    path,
    title: seo?.title,
    description: seo?.description,
    keywords: seo?.keywords,
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    ogImage: seo?.ogImage,
    fallbackTitle,
    fallbackDescription,
    type: opts?.type,
  });
}
