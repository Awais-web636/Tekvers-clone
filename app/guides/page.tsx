import type { Metadata } from "next";
import Link from "next/link";
import { guideSlugs, titleFromSlug } from "@/data/content";

export const metadata: Metadata = { title: "Guides & Insights", description: "Practical guides on AI, software development, web development, and building better systems." };

const featured = [
  { slug: "ai-receptionist", desc: "How AI receptionists work, what they cost, and how to deploy one for real business calls." },
  { slug: "website-development", desc: "A complete guide to planning, designing, building, and launching a modern website." },
  { slug: "what-is-a-web-developer", desc: "Skills, roles, and how to hire the right web developer for your project." },
  { slug: "software-development", desc: "A practical guide to building reliable software products from discovery to launch." },
];

export default function GuidesPage() {
  const rest = guideSlugs.filter(s => !featured.find(f => f.slug === s));
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Guides & insights</p>
          <h1 className="tv-page__title">Practical thinking<br/>for builders.</h1>
          <p className="tv-page__lede">Guides on AI, software, web development, and the decisions that make products work in the real world.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-featured-guides">
            {featured.map(f => (
              <Link key={f.slug} href={`/guides/${f.slug}`} className="tv-guide-card">
                <span className="tv-related-card__n">Guide</span>
                <h2>{titleFromSlug(f.slug)}</h2>
                <p>{f.desc}</p>
                <span className="tv-link-arrow" style={{marginTop:"auto", paddingTop:"1.25rem"}}>Read guide <span aria-hidden>→</span></span>
              </Link>
            ))}
          </div>
          <div style={{marginTop:"3rem"}}>
            <p className="tv-eyebrow">All guides</p>
            <div className="tv-article-list">
              {rest.map((slug) => (
                <Link key={slug} href={`/guides/${slug}`} className="tv-article-row">
                  <span className="tv-article-row__type">Guide</span>
                  <span className="tv-article-row__title">{titleFromSlug(slug)}</span>
                  <span className="tv-article-row__arrow" aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
