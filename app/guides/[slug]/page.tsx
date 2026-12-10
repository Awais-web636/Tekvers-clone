import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideSlugs, titleFromSlug } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return guideSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; if (!guideSlugs.includes(slug)) return {};
  const title = titleFromSlug(slug);
  return { title, description: `${title} — a practical guide by Tekvers.` };
}

function sections(title: string) {
  const topic = title.replace(/ Guide$/, "").replace(/ Checklist$/, "").replace(/ Buyers Guide$/, "").replace(/ Stack$/, "");
  return [
    { h: `What ${topic.toLowerCase()} means in practice`, p: `${topic} is most valuable when it solves a real operational problem. The best projects start with a clear outcome, a defined user, and constraints you can design around—budget, timeline, compliance, and the systems you already use.` },
    { h: "What to plan before you build", p: `Align on scope, success metrics, and ownership. Document the workflow as it exists today, then decide what should be automated, simplified, or rebuilt. Good planning prevents expensive rework and keeps delivery focused.` },
    { h: "Common mistakes to avoid", p: `Teams often overbuild the first version, skip integration details, or ignore adoption. A useful system is one people actually use. Prioritize the core workflow, make data trustworthy, and ship with training and support.` },
    { h: "How Tekvers can help", p: `Tekvers helps teams design and ship production-ready systems—from AI and web apps to ERP and cloud platforms. We bring senior engineers, clear communication, and a process built for real outcomes.` },
  ];
}

export default async function GuideDetail({ params }: Props) {
  const { slug } = await params; if (!guideSlugs.includes(slug)) notFound();
  const title = titleFromSlug(slug);
  const secs = sections(title);
  const related = guideSlugs.filter(s => s !== slug).slice(0, 5);
  return (
    <div className="tv-page">
      <article>
        <section className="tv-page-hero">
          <div className="tv-container tv-article-hero">
            <p className="tv-eyebrow"><Link href="/guides" style={{color:"inherit"}}>Guides</Link> / Practical guide</p>
            <h1 className="tv-article-title">{title}</h1>
            <p className="tv-page__lede">A practical guide by Tekvers—built to help you make better technical decisions.</p>
          </div>
        </section>
        <section className="tv-section" style={{paddingTop:0}}>
          <div className="tv-container tv-article-layout">
            <div className="tv-article-body">
              {secs.map(s => (<div key={s.h}><h2 className="tv-article-h2">{s.h}</h2><p>{s.p}</p></div>))}
              <div className="tv-article-callout">
                <h3>Need help with this?</h3>
                <p>We’ll help you turn this into a clear plan and a production-ready build.</p>
                <Link href="/contact" className="tv-btn tv-btn--accent">Get a Quote <span className="tv-btn__icon" aria-hidden>→</span></Link>
              </div>
            </div>
            <aside className="tv-article-aside">
              <div className="tv-aside-card">
                <p className="tv-eyebrow tv-eyebrow--muted">Related guides</p>
                <ul className="tv-aside-list">{related.map(s => <li key={s}><Link href={`/guides/${s}`}>{titleFromSlug(s)}</Link></li>)}</ul>
              </div>
            </aside>
          </div>
        </section>
      </article>
    </div>
  );
}
