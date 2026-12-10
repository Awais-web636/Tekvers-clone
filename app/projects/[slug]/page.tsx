import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyBySlug } from "@/data/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  return { title: `${c.name} Case Study`, description: c.tagline };
}

const num = (n: number) => String(n).padStart(2, "0");

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) notFound();
  const more = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 8);
  const hasReading = c.reading.length > 0;

  return (
    <div className="tv-case">
      <div className="tv-header-spacer" aria-hidden="true" />
      <header className="tv-container tv-case__intro">
        <nav className="tv-case__crumbs" aria-label="Breadcrumb">
          <Link href="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span>{c.name}</span>
        </nav>
        <div className="tv-case__pills">
          {c.pills.map((p) => (<span key={p} className="tv-case__pill">{p}</span>))}
        </div>
        <h1 id="case-heading" className="tv-case__title">{c.name}</h1>
        <div><p className="tv-case__type">{c.tagline}</p></div>
      </header>

      <div className="tv-container">
        <div className="tv-case__hero-media">
          <div className="tv-case__hero-inner">
            <Image className="tv-case__hero-img" src={c.image} alt={`${c.name} project preview`} fill sizes="100vw" priority />
          </div>
        </div>
      </div>

      <section className="tv-container tv-case__overview" aria-label="Project overview">
        <p className="tv-case__label">Project overview</p>
        <p className="tv-case__overview-text">{c.overview}</p>
        <dl className="tv-case__facts">
          <div><dt>Industry</dt><dd>{c.industry}</dd></div>
          <div><dt>Stack</dt><dd>{c.stack}</dd></div>
          <div><dt>Services</dt><dd>{c.servicesLabel}</dd></div>
          {c.liveUrl && (
            <div><dt>Live site</dt><dd><a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="tv-case__ext">{c.liveLabel} <span aria-hidden="true">↗</span></a></dd></div>
          )}
        </dl>
        <div className="tv-case__actions">
          <Link className="tv-btn" href="/contact">Discuss a similar build <span className="tv-btn__icon" aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <div className="tv-container tv-case__story">
        <section className="tv-case__block" aria-labelledby="case-context">
          <header className="tv-case__block-head"><span className="tv-case__num">01</span><h2 id="case-context" className="tv-case__h2">Background</h2></header>
          <div className="tv-case__lead-wrap">
            {c.background.map((t, i) => (<p key={i} className="tv-case__lead"><span>{t}</span></p>))}
          </div>
        </section>

        <section className="tv-case__versus" aria-label="Challenge and solution">
          <div className="tv-case__card tv-case__card--challenge">
            <header className="tv-case__card-head"><span className="tv-case__num">02</span><h2 id="case-problem" className="tv-case__card-tag">The challenge</h2></header>
            {c.challenge.map((t, i) => (<p key={i} className={i === 0 ? "tv-case__card-lead" : "tv-case__card-body"}><span>{t}</span></p>))}
          </div>
          <span className="tv-case__versus-arrow" aria-hidden="true">→</span>
          <div className="tv-case__card tv-case__card--solution">
            <header className="tv-case__card-head"><span className="tv-case__num">03</span><h2 id="case-solution" className="tv-case__card-tag">The solution</h2></header>
            {c.solution.map((t, i) => (<p key={i} className={i === 0 ? "tv-case__card-lead" : "tv-case__card-body"}><span>{t}</span></p>))}
          </div>
        </section>

        <section className="tv-case__block" aria-labelledby="case-approach">
          <header className="tv-case__block-head"><span className="tv-case__num">04</span><h2 id="case-approach" className="tv-case__h2">Our approach</h2></header>
          <ol className="tv-case__steps-grid">
            {c.steps.map((s, i) => (
              <li key={s.title} className="tv-case__step-card">
                <span className="tv-case__step-card-num">{num(i + 1)}</span>
                <h3 className="tv-case__step-card-title">{s.title}</h3>
                <p className="tv-case__step-card-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tv-case__duo" aria-label="Deliverables and outcomes">
          <div className="tv-case__panel">
            <header className="tv-case__card-head"><span className="tv-case__num">05</span><h2 id="case-deliverables" className="tv-case__card-tag">What we delivered</h2></header>
            <ul className="tv-case__checks">{c.delivered.map((d) => (<li key={d}>{d}</li>))}</ul>
          </div>
          <div className="tv-case__panel tv-case__panel--dark">
            <header className="tv-case__card-head"><span className="tv-case__num">06</span><h2 id="case-outcomes" className="tv-case__card-tag">Outcomes &amp; impact</h2></header>
            <ul className="tv-case__wins">{c.outcomes.map((d) => (<li key={d}>{d}</li>))}</ul>
            {c.outcomeNote && <p className="tv-case__panel-note"><span>{c.outcomeNote}</span></p>}
          </div>
        </section>

        <section className="tv-case__band" aria-label="Technology and services">
          <div>
            <h2 id="case-stack" className="tv-case__band-title">Technology</h2>
            <ul className="tv-case__chips" aria-label="Tech stack">{c.tech.map((t) => (<li key={t}>{t}</li>))}</ul>
          </div>
          <div>
            <h2 id="case-services" className="tv-case__band-title">Services delivered</h2>
            <ul className="tv-case__chips tv-case__chips--links">
              {c.services.map((s) => (<li key={s.href}><Link href={s.href}>{s.label} <span aria-hidden="true">↗</span></Link></li>))}
            </ul>
          </div>
        </section>

        {hasReading && (
          <section className="tv-case__block" aria-labelledby="case-resources">
            <header className="tv-case__block-head"><span className="tv-case__num">07</span><h2 id="case-resources" className="tv-case__h2">Further reading</h2></header>
            <ul className="tv-case__reading" role="list">
              {c.reading.map((r) => (
                <li key={r.href}><Link href={r.href}><span>{r.title}</span><span className="tv-case__reading-meta">{r.kind} ↗</span></Link></li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="tv-case__more" aria-labelledby="case-more">
        <div className="tv-container tv-case__more-head">
          <h2 id="case-more" className="tv-case__more-title">More work</h2>
          <Link className="tv-link-arrow" href="/projects">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className="tv-rail-x">
          <ul className="tv-rail-x__track">
            {[...more, ...more].map((m, i) => (
              <li key={`${m.slug}-${i}`} aria-hidden={i >= more.length}>
                <Link className="tv-rail-x__card" href={`/projects/${m.slug}`} tabIndex={i >= more.length ? -1 : undefined}>
                  <span className="tv-rail-x__media"><Image className="tv-rail-x__img" src={m.image} alt={m.name} fill sizes="460px" /></span>
                  <span className="tv-rail-x__name">{m.name} <span aria-hidden="true">↗</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
