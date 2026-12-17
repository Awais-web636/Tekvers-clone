import type { Metadata } from "next";
import { Clock, Mail, MapPin, Moon } from "lucide-react";
import { services } from "@/data/services";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { WHATSAPP_LINK } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Contact Tekvers | Hire a Remote Software Agency | Free Quote",
  description: "Share your specs or just an idea — we reply within hours. Free consultation, no obligation.",
};

const details = [
  { icon: Mail, label: "Email", value: "connect@tekvers.com", href: "mailto:connect@tekvers.com", note: "Send us an email anytime" },
  { icon: Moon, label: "Phone", value: "Available 24/7", href: WHATSAPP_LINK, note: "Call us for urgent matters" },
  { icon: MapPin, label: "Location", value: "Global delivery", note: "Collaborating across time zones" },
  { icon: Clock, label: "Response time", value: "< 24 hours", note: "We respond quickly" },
];

const trustSignals = [
  { title: "Free consultation", note: "No obligation, no sales pressure" },
  { title: "Response within 24 hours", note: "Usually within 2-4 hours" },
  { title: "Trusted by 10+ business partners", note: "Structured delivery aligned to your business hours" },
  { title: "100% client satisfaction", note: "Quality-first project delivery process" },
];

export default function ContactPage() {
  return (
    <div className="tv-page">
      <section className="tv-page-hero tv-cx-hero">
        <div className="tv-cx-wrap">
          <p className="tv-eyebrow tv-cx-eyebrow">Contact</p>
          <h1 className="tv-page__title tv-cx-title">Let’s Build Your Next<br />Product - Contact Tekvers</h1>
          <p className="tv-page__lede tv-cx-lede">Whether you have a detailed spec or just an idea, we are ready to help. Tell us about your project and we will usually respond within hours.</p>
        </div>
      </section>

      <section className="tv-cx-body">
        <div className="tv-cx-wrap">
          <div className="tv-cx-grid">
            <QuoteForm serviceOptions={services} textareaRows={4} variant="contact" />

            <aside className="tv-cx-aside" aria-label="TEKVERS contact details">
              <p className="tv-cx-hours">Monday – Friday: 9 AM – 6 PM PKT</p>
              <ul className="tv-cx-details">
                {details.map(({ icon: Icon, label, value, href, note }) => (
                  <li key={label} className="tv-cx-detail">
                    <Icon className="tv-cx-detail__icon" size={16} strokeWidth={1.8} aria-hidden />
                    <div>
                      <span className="tv-cx-label">{label}</span>
                      {href ? (
                        <a className="tv-cx-value" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{value}</a>
                      ) : (
                        <p className="tv-cx-value">{value}</p>
                      )}
                      <p className="tv-cx-note">{note}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="tv-cx-label tv-cx-trust-head">Trust signals</p>
              <ul className="tv-cx-trust">
                {trustSignals.map(({ title, note }) => (
                  <li key={title}>
                    <p className="tv-cx-value">{title}</p>
                    <p className="tv-cx-note">{note}</p>
                  </li>
                ))}
              </ul>

              <p className="tv-cx-label">Follow us</p>
              <div className="tv-cx-socials">
                <a href="https://github.com/tekvers" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/tek_vers" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
                  </svg>
                </a>
                <a href="mailto:connect@tekvers.com" aria-label="Email">
                  <Mail size={16} strokeWidth={1.8} aria-hidden />
                </a>
              </div>
            </aside>
          </div>

          <div className="tv-cx-why">
            <h2>Why Work With a Remote Software Agency?</h2>
            <p>Working with Tekvers gives you access to senior engineers at competitive rates without sacrificing quality. Our team is fluent in English, works across time zones, and follows strong standards for documentation, testing, and delivery.</p>
            <p>From early-stage startups to established enterprises, Tekvers builds digital products that perform in competitive markets.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
