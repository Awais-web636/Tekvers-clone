import Link from "next/link";

export default function NotFound() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">404</p>
          <h1 className="tv-page__title">Page not<br/>found.</h1>
          <p className="tv-page__lede">The page you’re looking for doesn’t exist or has been moved.</p>
          <div style={{marginTop:"2rem"}}>
            <Link href="/" className="tv-btn tv-btn--accent tv-btn--lg">Back home <span className="tv-btn__icon" aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
