import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container tv-article-hero">
          <p className="tv-eyebrow">Legal</p>
          <h1 className="tv-article-title">Terms of Service</h1>
          <p className="tv-page__lede">The terms governing use of the Tekvers website and communications with us.</p>
        </div>
      </section>
      <section className="tv-section" style={{paddingTop:0}}>
        <div className="tv-container tv-legal">
          <h2>Use of website</h2>
          <p>This website is provided for general information about Tekvers and our services. You agree to use it lawfully and not to misuse, disrupt, or attempt unauthorized access to the site.</p>
          <h2>Intellectual property</h2>
          <p>All content on this website—including text, designs, graphics, logos, and code—is owned by Tekvers or its licensors and is protected by applicable intellectual property laws. You may not reproduce or distribute it without written permission.</p>
          <h2>No guarantee</h2>
          <p>We strive to keep information accurate and up to date, but the website is provided “as is” without warranties of any kind. Service descriptions and case studies are illustrative and may not represent every outcome.</p>
          <h2>Engagements</h2>
          <p>Any professional services provided by Tekvers are governed by a separate written agreement or statement of work. Website content does not constitute a binding offer.</p>
          <h2>Limitation of liability</h2>
          <p>To the fullest extent permitted by law, Tekvers will not be liable for indirect, incidental, or consequential damages arising from your use of this website.</p>
          <h2>Changes</h2>
          <p>We may update these terms from time to time. Continued use of the website after changes means you accept the updated terms.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href="mailto:info@tekvers.com">info@tekvers.com</a>.</p>
        </div>
      </section>
    </div>
  );
}
