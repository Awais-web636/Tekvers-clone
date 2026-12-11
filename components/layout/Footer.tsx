import Link from "next/link";
import { footerCompany, footerProducts, footerServices } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="tv-footer">
      <div className="tv-container">
        <div className="tv-footer__grid">
          <div className="tv-footer__brand-col">
            <p className="tv-footer__brand">TEKVERS</p>
            <p className="tv-footer__about">Full-service technology partner. AI, software and cloud for growing businesses.</p>
            <div className="tv-footer__socials" aria-label="Social links">
              <a className="tv-footer__social" href="https://github.com/tekvers" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>
              </a>
              <a className="tv-footer__social" href="https://instagram.com/tek_vers" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
              </a>
              <a className="tv-footer__social" href="mailto:connect@tekvers.com" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
              </a>
            </div>
          </div>
          <div className="tv-footer__col">
            <h4>Services</h4>
            <ul className="tv-footer__list">
              {footerServices.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="tv-footer__col">
            <h4>Company</h4>
            <ul className="tv-footer__list">
              {footerCompany.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="tv-footer__col">
            <h4>Our products</h4>
            <ul className="tv-footer__list">
              {footerProducts.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>)}
            </ul>
          </div>
          <div className="tv-footer__col">
            <h4>Contact</h4>
            <ul className="tv-footer__list">
              <li>
                <a className="tv-footer__contact" href="mailto:connect@tekvers.com">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
                  </svg>
                  connect@tekvers.com
                </a>
              </li>
              <li>
                <span className="tv-footer__contact">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>
                  </svg>
                  Global delivery
                </span>
              </li>
              <li>
                <span className="tv-footer__availability">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z"/>
                  </svg>
                  Available 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="tv-footer__bottom">
          <p>© 2026 TEKVERS. All rights reserved.</p>
          <div className="tv-footer__legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>
        </div>
        <p className="tv-footer__wordmark" aria-hidden="true">TEKVERS</p>
      </div>
    </footer>
  );
}
