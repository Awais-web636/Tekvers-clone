import type { Metadata } from "next";
export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container tv-article-hero">
          <p className="tv-eyebrow">Legal</p>
          <h1 className="tv-article-title">Cookie Policy</h1>
          <p className="tv-page__lede">How Tekvers uses cookies and similar technologies on this website.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-legal">
          <h2>What cookies are</h2>
          <p>Cookies are small text files stored on your device when you visit a website. They help sites function, remember preferences, and understand how visitors use the site.</p>
          <h2>How we use cookies</h2>
          <p>We may use essential cookies for site functionality, analytics cookies to understand traffic and improve content, and preference cookies to remember choices you make.</p>
          <h2>Managing cookies</h2>
          <p>You can control or delete cookies through your browser settings. Disabling some cookies may affect how the website functions.</p>
          <h2>Third-party cookies</h2>
          <p>Some pages may include embedded content or tools from third parties (such as analytics or form services) that may set their own cookies according to their policies.</p>
          <h2>Contact</h2>
          <p>For questions about this policy, contact <a href="mailto:info@tekvers.com">info@tekvers.com</a>.</p>
        </div>
      </section>
    </div>
  );
}
