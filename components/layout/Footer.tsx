import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { footerCompany, footerProducts, footerServices } from "@/data/navigation";
import { WHATSAPP_LINK } from "@/lib/contact-links";

export function Footer() {
  return (
    <footer className="tv-footer">
      <div className="tv-container">
        <div className="tv-footer__grid">
          <div className="tv-footer__brand-col">
            <p className="tv-footer__about">Full-service technology partner. AI, software and cloud for growing businesses.</p>
            <div className="tv-footer__socials" aria-label="Social links">
              <a className="tv-footer__social" href="https://github.com/tekvers" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.22.7-3.9-1.55-3.9-1.55-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.73 1.27 3.4.97.1-.76.4-1.27.72-1.56-2.57-.29-5.27-1.29-5.27-5.74 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.59.24 2.77.12 3.06.75.81 1.2 1.84 1.2 3.11 0 4.46-2.71 5.45-5.3 5.73.42.37.77 1.1.77 2.22 0 1.6-.01 2.9-.01 3.3 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a className="tv-footer__social" href="https://www.instagram.com/tek_vers" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a className="tv-footer__social" href="mailto:connect@tekvers.com" aria-label="Email">
                <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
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
                <a className="tv-footer__contact" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                  WhatsApp +92 300 8358377
                </a>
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
