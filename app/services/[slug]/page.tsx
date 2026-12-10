import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, serviceBySlug } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const s = serviceBySlug(slug);
  if (!s) return {};
  return { title: s.title, description: s.excerpt };
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const related = services.filter(x => x.slug !== s.slug).slice(0, 3);
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow"><Link href="/services" style={{color:"inherit"}}>Services</Link> / {s.number}</p>
          <h1 className="tv-page__title" style={{maxWidth:"12ch"}}>{s.title}.</h1>
          <p className="tv-page__lede">{s.description}</p>
          <div style={{marginTop:"2rem", display:"flex", gap:".75rem", flexWrap:"wrap"}}>
            <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Start a project <span className="tv-btn__icon" aria-hidden>→</span></Link>
            <Link href="/projects" className="tv-btn tv-btn--outline tv-btn--lg">See our work</Link>
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">What you get</p>
            <h2 className="tv-heading__title">Built for real<br/>outcomes.</h2>
          </div>
          <ul className="tv-checklist">
            {s.bullets.map(b => <li key={b}><span className="tv-check">✓</span><span>{b}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">How we deliver</p><h2 className="tv-heading__title">A clear path<br/>to production.</h2></div>
            <div className="tv-heading__side"><p className="tv-heading__lede">Senior engineers, tight feedback loops, and production standards from day one.</p></div>
          </div>
          <div className="tv-process-grid">
            {s.process.map((p, i) => (
              <div className="tv-process-card" key={p.title}>
                <span className="tv-process-card__n">0{i+1}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">Deliverables</p>
            <h2 className="tv-heading__title">What we<br/>hand over.</h2>
          </div>
          <div className="tv-deliverables">
            {s.deliverables.map(d => <div className="tv-deliverable" key={d}>{d}</div>)}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">Tech we use</p>
            <h2 className="tv-heading__title">The right tools<br/>for the job.</h2>
          </div>
          <div className="tv-tech-tags">
            {s.technologies.map(t => <span className="tv-tech-tag" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      {s.faqs.length > 0 && (
        <section className="tv-section">
          <div className="tv-container tv-faq__grid">
            <div>
              <p className="tv-eyebrow">FAQs</p>
              <h2 className="tv-heading__title">Common<br/>questions.</h2>
            </div>
            <div className="tv-faq__list">
              {s.faqs.map(f => (
                <details className="tv-faq__item" key={f.q}>
                  <summary className="tv-faq__q">{f.q}<span className="tv-faq__icon" aria-hidden>+</span></summary>
                  <div className="tv-faq__a"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">More services</p><h2 className="tv-heading__title">Keep exploring.</h2></div>
            <div className="tv-heading__side"><Link href="/services" className="tv-link-arrow">All services <span aria-hidden>→</span></Link></div>
          </div>
          <div className="tv-related-grid">
            {related.map(r => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="tv-related-card">
                <span className="tv-related-card__n">{r.number}</span>
                <h3>{r.shortTitle}</h3>
                <p>{r.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="tv-page__closing">
            <h2 className="tv-page__closing-title">Ready to build with us?</h2>
            <div className="tv-page__closing-actions">
              <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Get a Quote <span className="tv-btn__icon" aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
