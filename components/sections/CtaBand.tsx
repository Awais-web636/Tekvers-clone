import Link from "next/link";

/** Recurring "Start a project" block shown above the footer on inner pages (mirrors tekvers.com). */
export function CtaBand() {
  return (
    <section className="tv-section tv-ctaband">
      <div className="tv-container">
        <div className="tv-page__closing">
          <div>
            <p className="tv-eyebrow">Start a project</p>
            <h2 className="tv-page__closing-title">Have something <em>ambitious</em> in mind?</h2>
          </div>
          <div className="tv-page__closing-actions">
            <Link href="/contact" className="tv-btn tv-btn--accent tv-btn--lg">Book a discovery call <span className="tv-btn__icon" aria-hidden>→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
