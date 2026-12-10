import type { Project } from "@/types";
import { caseStudies } from "@/data/case-studies";

// Project list used by the home page, sitemap and listings. Derived from the full
// case-study dataset (data/case-studies.ts) that mirrors tekvers.com/projects.
// The previous hand-written list is preserved in data/projects.legacy.ts.
export const projects: Project[] = caseStudies.map((c) => ({
  slug: c.slug,
  name: c.name,
  type: c.industry || c.tagline,
  categories: c.pills,
  image: c.image,
  summary: c.tagline,
  challenge: c.challenge.join(" "),
  solution: c.solution.join(" "),
  outcomes: c.outcomes,
  tech: c.tech,
  liveUrl: c.liveUrl,
}));

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

// Curated order used by the reference home page "Proof, not promises." section.
export const homeProjectSlugs = ["zallo", "sports-venue-booking-platform", "erp-saas-platform", "zizzle", "degn-dapp", "taxi-platform"];
