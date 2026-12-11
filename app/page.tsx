import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { homeProjectSlugs } from "@/data/projects";
import { homeProductCards, exploreLinks } from "@/data/home";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { InsightsCarousel } from "@/components/sections/InsightsCarousel";
import { homeFaqs, stats, techStack, testimonials } from "@/data/site";
import { QuoteForm } from "@/components/forms/QuoteForm";

const homeServices = services.slice(0, 10);
const insights = [
  { type: "Guide", topic: "HRM", title: "HRM Buyer's Guide: Employees, Leave, Payroll & Suite Interop", href: "/guides/hrm-buyers-guide", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "People ops", title: "HRM Use Cases: Onboarding, Leave, Payroll & Performance", href: "/blog/hrm-employee-lifecycle-use-cases", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "Finance", title: "Finance Buyer's Guide: COA, Journals, AR/AP & Suite Posting Integrations", href: "/guides/finance-buyers-guide", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "GL & AR/AP", title: "Finance Use Cases: COA, Journals, AR/AP & Month-End Close", href: "/blog/finance-gl-ar-ap-use-cases", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "POS", title: "POS Buyer's Guide: Registers, Checkout, CRM & Scheduling Integrations", href: "/guides/pos-buyers-guide", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "Retail checkout", title: "POS Retail Checkout Use Cases: Registers, Hold Carts & Session Close", href: "/blog/pos-retail-checkout-use-cases", image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "CRM", title: "CRM Buyer's Guide: Sales Pipeline, Quote-to-Order & Suite Integrations", href: "/guides/crm-buyers-guide", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "Sales pipeline", title: "CRM Sales Pipeline Use Cases: Leads, Receptionist Webhooks & Forecast", href: "/blog/crm-sales-pipeline-use-cases", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "Clinic billing", title: "Medical Billing for Clinics: Deposits, Pay Links & Patient Balances", href: "/guides/medical-billing-clinics", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "Outbound AI", title: "AI Outbound Dialer: Buyer's Guide for Consented Lead Campaigns", href: "/guides/ai-outbound-dialer", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "Patient payments", title: "Medical Billing Use Cases: Deposits, Balances, and Voice Price Estimates", href: "/blog/medical-billing-clinic-use-cases", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "Manpower ERP", title: "Manpower ERP UAE: Buyer's Guide for Workforce Supply, Timesheets & Billing", href: "/guides/manpower-erp-uae", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80" },
  { type: "Article", topic: "Med spa", title: "Deposits at Booking: Why Med Spas Need Scheduling Webhooks", href: "/blog/deposits-at-booking-med-spa", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80" },
  { type: "Guide", topic: "Real estate AI", title: "Real Estate AI Voice: Buyer's Guide for Acquisition & Disposition", href: "/guides/real-estate-ai-voice", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80" },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="tv-built-with" aria-label="Technology stack">
        <div className="tv-container tv-built-with__inner">
          <p className="tv-built-with__label">Built with</p>
          <div className="tv-built-with__mask">
            <div className="tv-built-with__track" aria-label="Technology names">
              {[...techStack, ...techStack].map((tech, i) => (
                <span key={`${tech}-${i}`} aria-hidden={i >= techStack.length}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tv-stats" aria-label="TEKVERS at a glance">
        <div className="tv-container">
          <p className="tv-stats__intro">A senior product &amp; engineering team for companies in logistics, fintech, healthcare, real estate and enterprise operations.</p>
          <dl className="tv-stats__grid">
            {stats.map((s) => (
              <div className="tv-stats__item" key={s.label}>
                <dt className="tv-stats__label">{s.label}</dt>
                <dd className="tv-stats__value">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tv-section tv-services-home" id="services">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div>
              <p className="tv-eyebrow">Capabilities</p>
              <h2 className="tv-heading__title">What we build<br/>for you</h2>
            </div>
            <div className="tv-heading__side">
              <p className="tv-heading__lede">From AI agents to ERP — one accountable team across strategy, design, engineering and long-term support.</p>
              <Link href="/services" className="tv-link-arrow">All 28 services <span aria-hidden>→</span></Link>
            </div>
          </div>
          <div className="tv-services-list">
            {homeServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="tv-service-row">
                <span className="tv-service-row__num">{s.number}</span>
                <span className="tv-service-row__name">{s.shortTitle}</span>
                <span className="tv-service-row__desc">{s.excerpt}</span>
                <span className="tv-service-row__arrow" aria-hidden>↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-section--dark tv-products-home">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div>
              <p className="tv-eyebrow">Business products</p>
              <h2 className="tv-heading__title">Software you can<br/>deploy today</h2>
            </div>
            <div className="tv-heading__side">
              <p className="tv-heading__lede">A suite gateway for identity and entitlements across modular CRM, finance and operations products — plus industry ERP for manufacturing, compliance and property management.</p>
              <Link href="/products" className="tv-btn tv-btn--ghost-dark">All products <span className="tv-btn__icon" aria-hidden>→</span></Link>
            </div>
          </div>
          <div className="tv-products-grid">
            {homeProductCards.map((p) => (
              <article key={p.slug} className="tv-product-card">
                <div className="tv-product-card__top">
                  <span className="tv-product-card__cat">{p.category}</span>
                </div>
                <h3 className="tv-product-card__name">{p.name}</h3>
                <p className="tv-product-card__tag">{p.tagline}</p>
                <ul className="tv-product-card__list">{p.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>
                <div className="tv-product-card__links">
                  <Link href={`/products/${p.slug}`}>View solution →</Link>
                  <Link href="/contact">Discuss rollout →</Link>
                </div>
              </article>
            ))}
          </div>
          <nav className="tv-explore" aria-label="Explore products and guides">
            <span className="tv-explore__label">Explore</span>
            {exploreLinks.map((l) => (<Link key={l.href} href={l.href} className="tv-explore__pill">{l.label}</Link>))}
          </nav>
        </div>
      </section>

      <section className="tv-section tv-projects-home" id="case-studies">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div>
              <p className="tv-eyebrow">Selected work</p>
              <h2 className="tv-heading__title">Proof, not<br/>promises.</h2>
            </div>
            <div className="tv-heading__side">
              <Link href="/projects" className="tv-link-arrow">View all <span aria-hidden>↗</span></Link>
            </div>
          </div>
          <ProjectsGrid items={caseStudies} filters={["All", "Web", "UI/UX", "Software", "ERP", "AI"]} limit={6} featured={homeProjectSlugs} showCounts={false} />
        </div>
      </section>

      <section className="tv-section tv-insights">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div>
              <p className="tv-eyebrow">Research &amp; insights</p>
              <h2 className="tv-heading__title">What we&apos;re<br/>studying</h2>
            </div>
            <div className="tv-heading__side">
              <p className="tv-heading__lede">Practitioner research on property management, venue booking, AI receptionists, automation tooling, CRM architecture and how engineering practice is changing.</p>
            </div>
          </div>
          <InsightsCarousel items={insights} />
        </div>
      </section>

      <section className="tv-section tv-section--dark tv-testimonials">
        <div className="tv-container">
          <div className="tv-heading tv-heading--split">
            <div>
              <p className="tv-eyebrow">Testimonials</p>
              <h2 className="tv-heading__title">Leaders who<br/>trust us</h2>
            </div>
            <div className="tv-heading__side">
              <p className="tv-heading__lede">Founders and operators across manufacturing, construction, textiles and services on what it is like to build with Tekvers.</p>
            </div>
          </div>
          <div className="tv-testimonials__grid">
            {testimonials.map((t) => (
              <blockquote className="tv-testimonial" key={t.name}>
                <div className="tv-testimonial__stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p className="tv-testimonial__quote">“{t.quote}”</p>
                <footer className="tv-testimonial__footer">
                  <div className="tv-testimonial__person">
                    <span className="tv-testimonial__avatar" aria-hidden>{t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <span className="tv-testimonial__who">
                      <span className="tv-testimonial__name">{t.name}</span>
                      <span className="tv-testimonial__role">{t.role}</span>
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-faq">
        <div className="tv-container tv-faq__grid">
          <div>
            <p className="tv-eyebrow">FAQ</p>
            <h2 className="tv-heading__title">Questions,<br/>answered</h2>
            <Link href="/contact" className="tv-link-arrow" style={{marginTop:"1.5rem", display:"inline-flex"}}>Talk to an engineer <span aria-hidden>→</span></Link>
          </div>
          <div className="tv-faq__list">
            {homeFaqs.map((f) => (
              <details className="tv-faq__item" key={f.q}>
                <summary className="tv-faq__q">{f.q}<span className="tv-faq__icon" aria-hidden>+</span></summary>
                <div className="tv-faq__a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-section tv-contact-cta" id="contact">
        <div className="tv-container tv-contact-cta__grid">
          <div>
            <p className="tv-eyebrow">Get a free quote</p>
            <h2 className="tv-heading__title">Let&apos;s build<br/>what&apos;s next.</h2>
            <div className="tv-contact-cta__points">
              <p><span>✦</span> Response within one business day</p>
              <p><span>✦</span> Fixed-scope builds, team augmentation or fractional CTO</p>
              <p><span>✦</span> NDA-friendly, timezone-aligned delivery</p>
            </div>
            <a className="tv-contact-cta__mail" href="mailto:connect@tekvers.com">connect@tekvers.com</a>
          </div>
          <QuoteForm serviceOptions={services.slice(0, 12)} textareaRows={5} variant="home" />
        </div>
      </section>
    </>
  );
}
