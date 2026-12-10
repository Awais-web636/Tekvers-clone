import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Services | Software Dev, AI, Cloud & Cybersecurity",
  description: "Software, AI and cloud services for remote teams — one partner for every layer of the stack.",
};

const snapshots = ["Fixed-scope MVP to measured expansion roadmap", "Fractional CTO windows", "Team augmentation pods", "Rescue gigs for stalled projects"];
const steps = [
  { t: "Discovery & Architecture", b: "We map goals, users and constraints, then define scope, architecture and a delivery plan." },
  { t: "Agile Build & QA", b: "Senior engineers ship in tight loops with demos, automated testing and production-ready standards." },
  { t: "Deployment & Support", b: "We launch, monitor and keep improving after go-live." },
];
const faqs = [
  { q: "What AI services does Tekvers provide?", a: "LLM integrations, AI agents, RAG search, voice AI receptionists, custom ML models and MLOps." },
  { q: "What industries does Tekvers specialize in?", a: "Logistics, freight, fintech, Web3, SaaS, e-commerce, healthcare and digital marketing." },
  { q: "Fixed-price or hourly?", a: "Both. We offer fixed-scope builds, time-and-materials, team augmentation and fractional CTO engagements." },
  { q: "Can you work with our existing tech team?", a: "Yes. We embed with in-house teams or take ownership of a workstream." },
  { q: "What is a typical project timeline?", a: "MVPs typically take 6–12 weeks; enterprise programs 3–9 months." },
  { q: "Do you offer post-launch support?", a: "Yes — monitoring, maintenance and continuous improvement retainers." },
];

export default function ServicesPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Capabilities</p>
          <h1 className="tv-page__title">Software, AI &amp; Cloud<br/>Services for Remote Teams</h1>
          <p className="tv-page__lede">A single partner for every layer of the stack — senior specialists across AI, product engineering, ERP, cloud and security.</p>
          <div className="tv-page__closing-actions" style={{ marginTop: "2rem" }}>
            <Link href="/#case-studies" className="tv-btn tv-btn--outline tv-btn--lg">Explore case studies</Link>
          </div>
        </div>
      </section>

      <section className="tv-section" style={{ paddingTop: 0 }}>
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">Engagement snapshots</p>
            <h2 className="tv-heading__title">Ways to<br/>work with us</h2>
            <Link href="/contact" className="tv-link-arrow" style={{ marginTop: "1.5rem", display: "inline-flex" }}>Start a scoped conversation <span aria-hidden>→</span></Link>
          </div>
          <div className="tv-process">
            {snapshots.map((s, i) => (<div className="tv-process__item" key={s}><span className="tv-process__n">0{i + 1}</span><div><h3>{s}</h3></div></div>))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container">
          <div className="tv-heading"><div><p className="tv-eyebrow">How engagements run</p><h2 className="tv-heading__title">Three steps,<br/>no surprises.</h2></div></div>
          <div className="tv-values" style={{ gridTemplateColumns: "repeat(3, minmax(0,1fr))" }}>
            {steps.map((s, i) => (<div className="tv-value" key={s.t}><span className="tv-value__n">0{i + 1}</span><h3 className="tv-value__title">{s.t}</h3><p className="tv-value__body">{s.b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container">
          <div className="tv-heading"><div><p className="tv-eyebrow">Individual service expertise</p><h2 className="tv-heading__title">Every service,<br/>in detail.</h2></div></div>
          <div className="tv-grid-3">
            {services.map((s) => (
              <article className="tv-card" key={s.slug}>
                <span className="tv-service-row__num">{s.number}</span>
                <h3 className="tv-card__title">{s.shortTitle}</h3>
                <ul className="tv-card__list">{s.bullets.slice(0, 4).map((b) => (<li key={b}>{b}</li>))}</ul>
                <div className="tv-card__links">
                  <Link href={`/services/${s.slug}`} className="tv-link-arrow">Explore service <span aria-hidden>→</span></Link>
                  <Link href="/contact" className="tv-link-arrow">Discuss scope <span aria-hidden>→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-faq">
        <div className="tv-container tv-faq__grid">
          <div><p className="tv-eyebrow">FAQ</p><h2 className="tv-heading__title">Services<br/>questions</h2></div>
          <div className="tv-faq__list">
            {faqs.map((f) => (
              <details className="tv-faq__item" key={f.q}>
                <summary className="tv-faq__q">{f.q}<span className="tv-faq__icon" aria-hidden>+</span></summary>
                <div className="tv-faq__a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
