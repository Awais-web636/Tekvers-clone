import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = productBySlug(slug); if (!p) return {};
  return { title: `${p.name} — ${p.category}`, description: p.summary };
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params; const p = productBySlug(slug); if (!p) notFound();
  const related = products.filter(x => x.slug !== p.slug).slice(0, 3);
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow"><Link href="/products" style={{color:"inherit"}}>Products</Link> / {p.category}</p>
          <div style={{display:"flex", gap:"1rem", alignItems:"center", marginBottom:"1rem", flexWrap:"wrap"}}>
            <span className={`tv-pill ${p.status === "Live" ? "tv-pill--live" : ""}`}>{p.status}</span>
          </div>
          <h1 className="tv-page__title" style={{maxWidth:"14ch"}}>{p.name}.</h1>
          <p className="tv-page__lede">{p.tagline}</p>
          <p className="tv-page__lede" style={{marginTop:"1rem", maxWidth:"46rem"}}>{p.summary}</p>
          <div style={{marginTop:"2rem", display:"flex", gap:".75rem", flexWrap:"wrap"}}>
            <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Book a demo <span className="tv-btn__icon" aria-hidden>→</span></Link>
            {p.website && <a href={p.website} target="_blank" rel="noreferrer" className="tv-btn tv-btn--outline tv-btn--lg">Visit website</a>}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">The problem</p>
            <h2 className="tv-heading__title">Why it<br/>exists.</h2>
          </div>
          <div>
            <p className="tv-hero__lead" style={{color:"rgba(242,243,245,.78)", marginTop:0, maxWidth:"40rem"}}>{p.problem}</p>
            <div style={{marginTop:"2rem"}}>
              <p className="tv-eyebrow tv-eyebrow--muted">Built for</p>
              <div className="tv-tech-tags">
                {p.builtFor.map(b => <span className="tv-tech-tag" key={b}>{b}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container">
          <div className="tv-heading"><div><p className="tv-eyebrow">Key features</p><h2 className="tv-heading__title">What it<br/>does.</h2></div></div>
          <div className="tv-feature-grid">
            {p.features.map((f, i) => (
              <div className="tv-feature-card" key={f.title}>
                <span className="tv-feature-card__n">0{i+1}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">How it works</p>
            <h2 className="tv-heading__title">Simple to<br/>get started.</h2>
          </div>
          <div className="tv-process">
            {p.howItWorks.map((step, i) => (
              <div className="tv-process__item" key={step}>
                <span className="tv-process__n">0{i+1}</span>
                <div><h3>{step}</h3></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {p.inside && p.inside.length > 0 && (
        <section className="tv-section tv-section--dark">
          <div className="tv-container tv-split">
            <div><p className="tv-eyebrow">What&apos;s inside</p><h2 className="tv-heading__title">Modules &amp;<br/>capabilities.</h2></div>
            <div className="tv-tech-tags">{p.inside.map(m => <span className="tv-tech-tag" key={m}>{m}</span>)}</div>
          </div>
        </section>
      )}

      <section className="tv-section">
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">Technology</p><h2 className="tv-heading__title">Built on a<br/>solid stack.</h2></div>
          <div className="tv-tech-tags">{p.tech.map(t => <span className="tv-tech-tag tv-tech-tag--light" key={t}>{t}</span>)}</div>
        </div>
      </section>

      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">More products</p><h2 className="tv-heading__title">Explore the suite.</h2></div>
            <div className="tv-heading__side"><Link href="/products" className="tv-link-arrow">All products <span aria-hidden>→</span></Link></div>
          </div>
          <div className="tv-related-grid">
            {related.map(r => (
              <Link key={r.slug} href={`/products/${r.slug}`} className="tv-related-card">
                <span className="tv-related-card__n">{r.category}</span>
                <h3>{r.name}</h3>
                <p>{r.tagline}</p>
              </Link>
            ))}
          </div>
          <div className="tv-page__closing">
            <h2 className="tv-page__closing-title">Want to see {p.name} in action?</h2>
            <div className="tv-page__closing-actions">
              <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Book a demo <span className="tv-btn__icon" aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
