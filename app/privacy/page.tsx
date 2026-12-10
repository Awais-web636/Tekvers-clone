import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container tv-article-hero">
          <p className="tv-eyebrow">Legal</p>
          <h1 className="tv-article-title">Privacy Policy</h1>
          <p className="tv-page__lede">How Tekvers collects, uses, and protects information when you visit our website or contact us.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-legal">
          <h2>Information we collect</h2>
          <p>We may collect information you provide directly, such as your name, email address, company, phone number, and project details when you submit a form or contact us. We may also collect basic usage data such as pages visited, browser type, and approximate location through standard analytics tools.</p>
          <h2>How we use information</h2>
          <p>We use information to respond to inquiries, provide proposals, improve our website, communicate about services, and maintain security. We do not sell your personal information.</p>
          <h2>Cookies</h2>
          <p>Our website may use cookies and similar technologies for functionality, analytics, and performance. You can control cookies through your browser settings.</p>
          <h2>Data sharing</h2>
          <p>We may share information with trusted service providers who help us operate our website and business (such as hosting, analytics, or communication tools), under appropriate confidentiality obligations. We may also disclose information when required by law.</p>
          <h2>Data security</h2>
          <p>We take reasonable technical and organizational measures to protect information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
          <h2>Your choices</h2>
          <p>You may request access to, correction of, or deletion of personal information you have provided by contacting us at <a href="mailto:info@tekvers.com">info@tekvers.com</a>.</p>
          <h2>Contact</h2>
          <p>For privacy questions, contact Tekvers at <a href="mailto:info@tekvers.com">info@tekvers.com</a>.</p>
        </div>
      </section>
    </div>
  );
}
