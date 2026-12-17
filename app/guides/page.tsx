import type { Metadata } from "next";
import Link from "next/link";
import { blogSlugs, guideSlugs, titleFromSlug } from "@/data/content";

export const metadata: Metadata = { title: "Web Development Guides", description: "Guides on web development careers, salaries, stacks, security, AI, and hiring for developers and businesses." };

const descriptions: Record<string, string> = {
  "ai-receptionist": "How AI receptionists work, what they cost, and how to deploy one for real business calls.",
  "website-development": "A complete guide to planning, designing, building, and launching a modern website.",
  "what-is-a-web-developer": "Skills, roles, and how to hire the right web developer for your project.",
  "software-development": "A practical guide to building reliable software products from discovery to launch.",
};

function guideCard(slug: string) {
  const match = slug.match(/^(.*?)-(stack-guide|checklist-guide|buyers-guide-guide|buyers-guide)$/);
  const topic = titleFromSlug(match ? match[1] : slug);

  switch (match?.[2]) {
    case "stack-guide":
      return {
        label: `${topic} tech stack guide`,
        title: `Choosing a Tech Stack for ${topic} in 2026`,
        desc: `How to choose the right stack for ${topic}, which patterns to reuse, and when to simplify.`,
      };
    case "checklist-guide":
      return {
        label: `${topic} implementation checklist`,
        title: `${topic} Implementation Checklist for Growing Teams`,
        desc: `Step-by-step ${topic} checklist: discovery, data model, integrations, launch, and hypercare.`,
      };
    case "buyers-guide-guide":
    case "buyers-guide":
      return {
        label: `${topic} buyer's guide`,
        title: `${topic} Buyer's Guide: How to Evaluate Vendors (2026)`,
        desc: `Complete buyer's guide to ${topic}: requirements, vendor questions, and proof points to check.`,
      };
    default:
      return {
        label: "Guide",
        title: topic,
        desc: descriptions[slug] ?? `A practical guide to ${topic}, built to help you make better technical decisions.`,
      };
  }
}

export default function GuidesPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero tv-cx-hero">
        <div className="tv-cx-wrap">
          <p className="tv-eyebrow tv-cx-eyebrow">Guides</p>
          <h1 className="tv-page__title tv-cx-title">Web Development Guides</h1>
          <p className="tv-page__lede tv-cx-lede">{guideSlugs.length} in-depth guides on web development careers, salaries, stacks, security, AI, and hiring—written for developers and businesses worldwide.</p>
          <p className="tv-guides-links">
            <Link href="/blog">Blog ({blogSlugs.length} articles)</Link>
            <span aria-hidden>·</span>
            <Link href="/services/locations">Global locations</Link>
          </p>
        </div>
      </section>

      <section className="tv-guides-body">
        <div className="tv-cx-wrap">
          <div className="tv-guides-grid">
            {guideSlugs.map((slug) => {
              const { label, title, desc } = guideCard(slug);
              return (
                <Link key={slug} href={`/guides/${slug}`} prefetch={false} className="tv-guide-card">
                  <span className="tv-guide-card__label">{label}</span>
                  <h2>{title}</h2>
                  <p>{desc}</p>
                  <span className="tv-guide-card__more">Read guide <span aria-hidden>→</span></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
