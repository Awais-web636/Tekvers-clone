import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogSlugs, titleFromSlug } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return blogSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; if (!blogSlugs.includes(slug)) return {};
  const title = titleFromSlug(slug);
  return { title, description: `${title} — practical insights from the Tekvers team on software, AI, and product delivery.` };
}

function makeParagraphs(slug: string, title: string) {
  const topic = title.replace(/ 2026$/, "").replace(/ Guide$/, "").replace(/ Playbook$/, "").replace(/ Architecture$/, "").replace(/ Mistakes$/, "").replace(/ ROI$/, "");
  return [
    `${topic} is one of those areas where the difference between a demo and a durable system shows up fast. At Tekvers, we approach it with production discipline: clear scope, measurable outcomes, and engineering choices that hold up after launch.`,
    `The most common mistake teams make is starting with tools instead of the workflow. The right question is not “which stack is trending?” but “what business outcome should this system reliably produce?” Once that is clear, architecture, integrations, and UX decisions get much easier.`,
    `A strong implementation usually comes down to a few fundamentals: clean data flow, secure access, observability, and a rollout plan that respects how people actually work. Whether the project is an AI product, an ERP module, or a customer-facing platform, the goal is the same—reduce friction and make outcomes visible.`,
    `If you are planning a project in this space, start small but design for scale. Ship a useful first version, instrument it, learn from real usage, and iterate with intent. That is how software compounds in value instead of becoming another abandoned tool.`,
  ];
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params; if (!blogSlugs.includes(slug)) notFound();
  const title = titleFromSlug(slug);
  const paras = makeParagraphs(slug, title);
  const related = blogSlugs.filter(s => s !== slug).slice(0, 4);
  return (
    <div className="tv-page">
      <article>
        <section className="tv-page-hero">
          <div className="tv-container tv-article-hero">
            <p className="tv-eyebrow"><Link href="/blog" style={{color:"inherit"}}>Blog</Link> / Insight</p>
            <h1 className="tv-article-title">{title}</h1>
            <p className="tv-page__lede">Practical perspective from Tekvers on building systems that work in the real world.</p>
          </div>
        </section>
        <section className="tv-section" style={{paddingTop:0}}>
          <div className="tv-container tv-article-layout">
            <div className="tv-article-body">
              {paras.map((p, i) => <p key={i}>{p}</p>)}
              <div className="tv-article-callout">
                <h3>Building something similar?</h3>
                <p>Tekvers designs and ships production-ready AI, software, and cloud systems. Let’s talk about your use case.</p>
                <Link href="/contact" className="tv-btn tv-btn--accent">Talk to us <span className="tv-btn__icon" aria-hidden>→</span></Link>
              </div>
            </div>
            <aside className="tv-article-aside">
              <div className="tv-aside-card">
                <p className="tv-eyebrow tv-eyebrow--muted">More insights</p>
                <ul className="tv-aside-list">
                  {related.map(s => <li key={s}><Link href={`/blog/${s}`}>{titleFromSlug(s)}</Link></li>)}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </article>
    </div>
  );
}
