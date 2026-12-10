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
              <li><a href="mailto:connect@tekvers.com">connect@tekvers.com</a></li>
              <li><span className="tv-footer__plain">Global delivery</span></li>
              <li><span className="tv-footer__plain">Available 24/7</span></li>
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
      </div>
    </footer>
  );
}
