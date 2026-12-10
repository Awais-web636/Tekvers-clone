import Link from "next/link";
import type { ReactNode } from "react";

type AuthShellProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ eyebrow, title, lead, children, footer }: AuthShellProps) {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">{eyebrow}</p>
          <h1 className="tv-page__title">{title}</h1>
          <p className="tv-page__lede">{lead}</p>
        </div>
      </section>

      <section className="tv-section" style={{ paddingTop: 0 }}>
        <div className="tv-container tv-auth__grid">
          <div className="tv-auth__aside">
            <div className="tv-contact-details">
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">Why Tekvers</span>
                <p>One team for AI, software, cloud, and ERP. Secure systems built for the long run.</p>
              </div>
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">What you get</span>
                <p>Access to your projects, clear communication, and senior engineers from day one.</p>
              </div>
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">Need help?</span>
                <p>
                  Email us at <a href="mailto:info@tekvers.com">info@tekvers.com</a> or{" "}
                  <Link href="/contact">talk to our team</Link>.
                </p>
              </div>
            </div>
            <div className="tv-contact-cta__points" style={{ marginTop: "2rem" }}>
              <p><span>✦</span> Secure, production-ready systems</p>
              <p><span>✦</span> Senior engineers from day one</p>
              <p><span>✦</span> Support that stays after launch</p>
            </div>
          </div>

          <div className="tv-contact-card tv-auth__card">
            {children}
            {footer ? <div className="tv-auth__footer">{footer}</div> : null}
          </div>
        </div>
      </section>
    </div>
  );
}
