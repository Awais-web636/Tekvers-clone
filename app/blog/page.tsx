import type { Metadata } from "next";
import Link from "next/link";
import { blogSlugs, titleFromSlug } from "@/data/content";

export const metadata: Metadata = { title: "Blog", description: "Insights on software, AI, product delivery, and technology decisions from Tekvers." };

export default function BlogPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Blog</p>
          <h1 className="tv-page__title">Ideas from<br/>the build room.</h1>
          <p className="tv-page__lede">Practical writing on AI, software delivery, architecture, and the lessons we learn building real products.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-article-list">
            {blogSlugs.map((slug) => (
              <Link key={slug} href={`/blog/${slug}`} className="tv-article-row">
                <span className="tv-article-row__type">Article</span>
                <span className="tv-article-row__title">{titleFromSlug(slug)}</span>
                <span className="tv-article-row__arrow" aria-hidden>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
