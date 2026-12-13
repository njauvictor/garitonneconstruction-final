/**
 * Seed the Neon database with the existing static project/service data
 * and default SEO rows. Safe to re-run (upserts by slug/route).
 *
 * Usage: npx tsx scripts/seed.ts
 */
import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });
import { projects } from "../lib/projects";
import { services } from "../lib/services";
import {
  upsertProject,
  upsertService,
  upsertSeoPage,
  queryProjects,
  queryServices,
} from "../lib/db";

async function main() {
  console.log("Seeding projects...");
  for (const [i, p] of projects.entries()) {
    await upsertProject({
      slug: p.slug,
      title: p.title,
      kicker: p.kicker,
      category: p.category,
      client: p.client,
      location: p.location,
      year: p.year,
      duration: p.duration,
      value: p.value,
      status: p.status,
      builtArea: p.builtArea,
      tagline: p.tagline,
      intro: p.intro,
      overview: p.overview,
      challenge: p.challenge,
      solution: p.solution,
      impact: p.impact,
      heroImage: p.heroImage,
      gallery: p.gallery,
      stats: p.stats,
      scope: p.scope,
      keyHighlights: p.keyHighlights,
      faqs: p.faqs,
      testimonial: p.testimonial,
      sortOrder: i,
    });
  }
  console.log(`  ${projects.length} projects upserted`);

  console.log("Seeding services...");
  for (const [i, s] of services.entries()) {
    await upsertService({
      slug: s.slug,
      title: s.title,
      kicker: s.kicker,
      tagline: s.tagline,
      intro: s.intro,
      heroImage: s.heroImage,
      gallery: s.gallery,
      points: s.points,
      features: s.features,
      faqs: s.faqs,
      icon: s.icon,
      sortOrder: i,
    });
  }
  console.log(`  ${services.length} services upserted`);

  console.log("Verifying...");
  const pCount = (await queryProjects()).length;
  const sCount = (await queryServices()).length;
  console.log(`  DB now has ${pCount} projects, ${sCount} services`);

  // Default SEO rows for static routes (only fills empty fields)
  const defaults: [string, string, string, string][] = [
    ["/", "Garitonne Construction | Building, Civil Engineering & Design-to-Handover",
      "Garitonne Construction delivers General Building Construction, Civil Engineering, Structural Works, MEP Services, Renovation, Interior Finishes, Project Management, Material Supply, and Plant Hire — from concept design and approvals through construction and handover.",
      "Garitonne Construction,Building construction Kenya,Civil engineering and infrastructure,Structural engineering reinforced concrete steel,MEP services and interior fit-outs,Plant machinery and equipment hire"],
    ["/projects", "Our Projects & Engineering Portfolio | Garitonne Construction",
      "Explore residential, commercial, industrial, institutional, and civil engineering projects delivered from concept design to handover by Garitonne Construction.",
      "Garitonne Construction projects,building construction kenya,civil engineering roads drainage,commercial office blocks nairobi,residential maisonettes apartments"],
    ["/services", "Construction Services | Garitonne Construction",
      "General building construction, civil engineering, architectural design, structural engineering, MEP, renovation, interior fit-outs, project management, material supply, and plant hire across Kenya.",
      "construction services kenya,building contractors nairobi,civil engineering services,MEP services,plant hire nairobi"],
    ["/contact", "Contact Garitonne Construction | Get a Project Quote",
      "Contact Garitonne Construction for building, civil engineering, and construction project quotes across Kenya. Call +254 707 290 012 or send us your project brief.",
      "contact garitonne construction,construction company nairobi,building contractor contact kenya"],
  ];

  console.log("Seeding SEO defaults...");
  for (const [route, title, description, keywords] of defaults) {
    await upsertSeoPage(route, {
      title,
      description,
      keywords,
      ogTitle: title,
      ogDescription: description,
      ogImage: "/Building on Construction.webp",
    });
  }
  console.log("Done.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
