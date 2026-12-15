import type { Metadata } from "next";
import { services } from "@/data/services";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { WHATSAPP_LINK } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Contact Tekvers | Hire a Remote Software Agency | Free Quote",
  description: "Share your specs or just an idea — we reply within hours. Free consultation, no obligation.",
};

export default function ContactPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero">
        <div className="tv-container">
          <p className="tv-eyebrow">Contact</p>
          <h1 className="tv-page__title">Let’s Build Your Next Product<br/>— Contact Tekvers</h1>
          <p className="tv-page__lede">Send detailed specs or just an idea — we respond within hours.</p>
        </div>
      </section>
      <section className="tv-section tv-contact-page" style={{ paddingTop: 0 }}>
        <div className="tv-container tv-contact-cta__grid">
          <QuoteForm serviceOptions={services} textareaRows={6} variant="contact" />
          <aside className="tv-contact-page__aside" aria-label="TEKVERS contact details">
            <p className="tv-contact-page__hours">Monday – Friday: 9 AM – 6 PM PKT</p>
            <div className="tv-contact-details">
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">Email</span>
                <a href="mailto:connect@tekvers.com">connect@tekvers.com</a>
                <p>Send us an email anytime</p>
              </div>
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">WhatsApp</span>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">+92 300 8358377</a>
                <p>Chat with us for urgent matters</p>
              </div>
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">Location</span>
                <p>Global delivery</p>
                <p>Collaborating across time zones</p>
              </div>
              <div className="tv-contact-detail">
                <span className="tv-contact-detail__label">Response time</span>
                <p>&lt; 24 hours</p>
                <p>We respond quickly</p>
              </div>
            </div>
            <div className="tv-contact-page__trust">
              <p className="tv-contact-detail__label">Trust signals</p>
              <div className="tv-contact-cta__points">
                <p><span>✦</span> Free consultation</p>
                <p><span>✦</span> Response within 24 hours</p>
                <p><span>✦</span> Trusted by 10+ business partners</p>
                <p><span>✦</span> 100% client satisfaction</p>
              </div>
            </div>
            <div className="tv-contact-page__follow">
              <p className="tv-contact-detail__label">Follow us</p>
              <div className="tv-contact-page__socials">
                <a href="https://github.com/tekvers" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.instagram.com/tek_vers" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="mailto:connect@tekvers.com">Email</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="tv-section" style={{ paddingTop: 0 }}>
        <div className="tv-container tv-split">
          <div><p className="tv-eyebrow">Why us</p><h2 className="tv-heading__title">Why Work With a<br/>Remote Software Agency?</h2></div>
          <div className="tv-prose">
            <p>Senior engineers at competitive rates, English-speaking and aligned across time zones, with documentation and testing standards you can rely on.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
