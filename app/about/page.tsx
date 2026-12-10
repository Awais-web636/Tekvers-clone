import type { Metadata } from "next";
import Link from "next/link";
import { stats } from "@/data/site";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { caseStudies } from "@/data/case-studies";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "About Tekvers | Software & AI Agency",
  description: "Tekvers is a full-service software and AI agency delivering production software for logistics, enterprise SaaS, Web3, fintech and digital marketing.",
};

const values = [
  { n: "01", title: "Honesty", body: "We tell you what will work, what won’t, and what it takes to ship." },
  { n: "02", title: "Professionalism", body: "Clear communication, documented decisions and dependable delivery." },
  { n: "03", title: "Creativeness", body: "Product thinking that finds better answers than the obvious build." },
  { n: "04", title: "Quality", body: "Production-grade engineering, tested and ready for real users." },
];
const why = [
  { t: "60–70% Cost Savings", b: "Senior engineering at a fraction of typical agency rates." },
  { t: "Full-Stack Team", b: "Design, engineering, QA and DevOps under one roof." },
  { t: "Radical Transparency", b: "Open roadmaps, honest estimates and visible progress." },
  { t: "Production-Grade Output", b: "Secure, documented systems built to scale." },
  { t: "24/7 Cross-Timezone", b: "Delivery aligned to your business hours." },
  { t: "No Vendor Lock-In", b: "You own the code, the docs and the infrastructure." },
];
const aboutServices = ["ai-machine-learning", "business-process-automation", "generative-ai-llm", "erp-digital-transformation", "software-development", "cloud-devops", "cybersecurity", "ui-ux-design", "digital-marketing", "web-development-pakistan"]
  .map((s) => services.find((x) => x.slug === s)!).filter(Boolean);
const aboutProducts = ["medical-billing", "outbound", "manpower", "real-estate-ai", "hostel-property-management-system", "cosmetics-personal-care-erp", "pharmaceutical-erp", "pharma-serialization-track-and-trace", "fertilizer-agrochemicals-erp", "textile-erp", "sales-force-automation"]
  .map((s) => products.find((x) => x.slug === s)!).filter(Boolean);
const selected = ["zallo", "velay", "erp-saas-platform", "zizzle", "degn-dapp", "taxi-platform"]
  .map((s) => caseStudies.find((x) => x.slug === s)!).filter(Boolean);
const faqs = [
  { q: "Where is Tekvers located?", a: "Tekvers delivers globally with a distributed team, aligned to your business hours." },
  { q: "When was Tekvers founded?", a: "Tekvers was founded in 2024." },
  { q: "How big is the team?", a: "A tight team of senior engineers, designers and product leads, scaled up per engagement." },
  { q: "Can I hire Tekvers for a long-term engagement?", a: "Yes — dedicated squads, fractional CTO engagements and retainers are all available." },
];

export default function AboutPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">About</p>
          <h1 className="tv-page__title">About Tekvers —<br/>The Software &amp; AI Agency<br/>Behind Your Next Big Product</h1>
          <p className="tv-page__lede">Tekvers is a full-service agency delivering software for real production. Since 2024 we have shipped 50+ projects across logistics, enterprise SaaS, Web3, fintech and digital marketing. We combine product thinking, engineering and operational discipline — with clean handoffs, documentation and post-launch support.</p>
          <div className="tv-page__closing-actions" style={{ marginTop: "2rem" }}>
            <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Book a discovery call <span className="tv-btn__icon" aria-hidden>→</span></Link>
            <Link href="/projects" className="tv-btn tv-btn--outline tv-btn--lg">View case studies</Link>
          </div>
        </div>
      </section>

      <section className="tv-stats" aria-label="At a glance">
        <div className="tv-container">
          <p className="tv-stats__intro">At a glance</p>
          <dl className="tv-stats__grid">
            {[{ label: "Projects delivered", value: "50+" }, { label: "Active partnerships", value: "10+" }, ...stats.filter((s) => s.label !== "Projects since 2024" && s.label !== "Happy clients")].map((s) => (
              <div className="tv-stats__item" key={s.label}><dt className="tv-stats__label">{s.label}</dt><dd className="tv-stats__value">{s.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container tv-split">
          <div>
            <p className="tv-eyebrow">Our story</p>
            <h2 className="tv-heading__title">Built to Solve the<br/>Outsourcing Problem</h2>
          </div>
          <div className="tv-prose">
            <p>Too many agencies disappear after launch — leaving you with code nobody understands and no one to call. Tekvers started in 2024 to be different.</p>
            <p>We stay accountable from discovery to deployment and beyond: transparent scope, senior people on the work, documentation you can hand to any team, and support that does not end at go-live.</p>
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container">
          <div className="tv-heading"><div><p className="tv-eyebrow">Core values</p><h2 className="tv-heading__title">What we stand for</h2></div></div>
          <div className="tv-values">
            {values.map((v) => (<div className="tv-value" key={v.n}><span className="tv-value__n">{v.n}</span><h3 className="tv-value__title">{v.title}</h3><p className="tv-value__body">{v.body}</p></div>))}
          </div>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container">
          <div className="tv-heading"><div><p className="tv-eyebrow">Why Tekvers</p><h2 className="tv-heading__title">Why Businesses<br/>Choose Tekvers</h2></div></div>
          <div className="tv-grid-3">
            {why.map((w) => (<div className="tv-card" key={w.t}><h3 className="tv-card__title">{w.t}</h3><p className="tv-muted">{w.b}</p></div>))}
          </div>
        </div>
      </section>

      <section className="tv-section" style={{ paddingTop: 0 }}>
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">What we do</p><h2 className="tv-heading__title">Services</h2></div>
            <div className="tv-heading__side"><Link href="/services" className="tv-link-arrow">View all services <span aria-hidden>→</span></Link></div>
          </div>
          <div className="tv-grid-3">
            {aboutServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="tv-card">
                <h3 className="tv-card__title">{s.shortTitle}</h3>
                <p className="tv-muted">{s.excerpt}</p>
                <span className="tv-link-arrow">Explore service <span aria-hidden>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">Product line</p><h2 className="tv-heading__title">Industry ERP<br/>Products</h2></div>
            <div className="tv-heading__side">
              <p className="tv-heading__lede">20+ years of enterprise heritage, built on React.js, .NET Core and Flutter.</p>
              <Link href="/products" className="tv-btn tv-btn--ghost-dark">View all products <span className="tv-btn__icon" aria-hidden>→</span></Link>
            </div>
          </div>
          <div className="tv-products-grid">
            {aboutProducts.map((p) => (
              <article key={p.slug} className="tv-product-card">
                <div className="tv-product-card__top"><span className="tv-product-card__cat">{p.category}</span></div>
                <h3 className="tv-product-card__name">{p.name}</h3>
                <p className="tv-product-card__tag">{p.tagline}</p>
                <div className="tv-product-card__links"><Link href={`/products/${p.slug}`}>View solution →</Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div><p className="tv-eyebrow">Selected work · 50+ projects</p><h2 className="tv-heading__title">Built &amp; Shipped</h2></div>
            <div className="tv-heading__side"><Link href="/projects" className="tv-link-arrow">View full portfolio <span aria-hidden>↗</span></Link></div>
          </div>
          <ul className="tv-works" role="list">
            {selected.map((p) => (
              <li key={p.slug}>
                <article className="tv-work">
                  <Link className="tv-work__link" href={`/projects/${p.slug}`}>
                    <span className="tv-work__media"><img className="tv-work__img" src={p.image} alt={p.name} style={{ objectFit: "cover", width: "100%", height: "100%" }} /></span>
                    <span className="tv-work__meta">{p.pills.join(" / ")}</span>
                    <h3 className="tv-work__title">{p.name}<span className="tv-work__arrow" aria-hidden>↗</span></h3>
                    <span className="tv-work__type">Read case study</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tv-section tv-faq">
        <div className="tv-container tv-faq__grid">
          <div><p className="tv-eyebrow">FAQ</p><h2 className="tv-heading__title">About Tekvers<br/>FAQs</h2></div>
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
