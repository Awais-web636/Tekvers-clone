import Link from "next/link";
import { HeroRotator } from "@/components/sections/HeroRotator";

export function Hero() {
  return (
    <section className="tv-hero" aria-label="Hero">
      <div className="tv-hero__bg" aria-hidden>
        <div className="tv-hero__orb tv-hero__orb--a" />
        <div className="tv-hero__orb tv-hero__orb--b" />
        <div className="tv-hero__gridlines" />
      </div>
      <div className="tv-container tv-hero__inner">
        <div className="tv-hero__left">
          <p className="tv-eyebrow tv-hero__eyebrow">
            <span>Software &amp; AI engineering partner</span>
            <span className="tv-hero__badge-sep" aria-hidden />
            <span className="tv-hero__badge-muted">50+ products shipped</span>
          </p>
          <h1 className="tv-hero__title">
            <span className="tv-hero__line">Engineering intelligent</span>
            <span className="tv-hero__line">software for ambitious</span>
            <span className="tv-hero__line">companies.</span>
          </h1>
          <p className="tv-hero__lead">Secure, production-ready systems that cut manual work and compound in value as you grow. We design, build and scale <HeroRotator /></p>
          <div className="tv-hero__actions">
            <Link href="/contact" className="tv-btn tv-btn--light tv-btn--lg">Start a project <span className="tv-btn__icon" aria-hidden>→</span></Link>
            <Link href="/#case-studies" className="tv-btn tv-btn--ghost-dark tv-btn--lg">View case studies</Link>
          </div>
        </div>
      </div>
      <div className="tv-hero__scroll" aria-hidden>
        <span className="tv-hero__scroll-line" />
        <span className="tv-hero__scroll-label">Scroll</span>
      </div>
    </section>
  );
}
