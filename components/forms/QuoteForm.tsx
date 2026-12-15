"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

type ServiceOption = {
  slug: string;
  title: string;
  shortTitle: string;
};

type QuoteFormProps = {
  serviceOptions: ServiceOption[];
  textareaRows: number;
  variant?: "default" | "home" | "home-cta" | "contact";
};

type FormFeedback = {
  type: "success" | "error";
  message: string;
};

export function QuoteForm({ serviceOptions, textareaRows, variant = "default" }: QuoteFormProps) {
  const contact = variant === "contact";
  const home = contact || variant === "home" || variant === "home-cta";
  const homeCta = variant === "home-cta";
  const { notify } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const formValue = (name: string) => (formData.get(name)?.toString() ?? "").trim();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formValue("name"),
          email: formValue("email"),
          company: formValue("company"),
          service: formValue("service"),
          website: formValue("website"),
          message: formValue("message"),
        }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
            ? result.error
            : "We couldn’t submit your request. Please check your details and try again.";
        setFeedback({ type: "error", message });
        notify("error", message);
        return;
      }

      if (typeof result !== "object" || result === null || !("message" in result) || typeof result.message !== "string") {
        throw new Error("The server returned an invalid response.");
      }

      form.reset();
      setFeedback({ type: "success", message: result.message });
      notify("success", result.message);
    } catch (error) {
      console.error("Contact form request failed:", error);
      const message = "We couldn’t send your request. Please try again or email us directly.";
      setFeedback({ type: "error", message });
      notify("error", message);
    } finally {
      setSubmitting(false);
    }
  }

  const serviceField = (
    <label className="tv-field">
      <span>{home ? "Service Interest *" : "Service needed"}</span>
      <select name="service" defaultValue="" required={home}>
        <option value="" disabled>Select a service</option>
        {serviceOptions.map((service) => (
          <option key={service.slug} value={service.title}>{service.shortTitle}</option>
        ))}
        <option value="Other">Other</option>
      </select>
    </label>
  );

  return (
    <div className="tv-contact-card">
      {contact ? (
        <p className="tv-contact-form__note">Fields marked * are required.</p>
      ) : (
        <>
          <h3 className="tv-contact-card__title">{home ? "Get a Free Quote" : "Get a Quote"}</h3>
          <p className="tv-contact-card__sub">{home ? "Share your requirements and our team will get back to you within one business day." : "Share your details and we’ll get back to you with a tailored estimate."}</p>
        </>
      )}
      <form className="tv-form" onSubmit={handleSubmit}>
        <div className="tv-form__row">
          <label className="tv-field">
            <span>{home ? "Name" : "Full name"}</span>
            <input name="name" required minLength={2} maxLength={120} placeholder="Your name" />
          </label>
          <label className="tv-field">
            <span>{home ? "Email *" : "Work email"}</span>
            <input name="email" type="email" required maxLength={254} placeholder={contact ? "your@email.com" : "you@company.com"} />
          </label>
        </div>
        {contact ? (
          <div className="tv-form__row">
            {serviceField}
            <label className="tv-field">
              <span>Website</span>
              <input name="website" maxLength={300} placeholder="https://" />
            </label>
          </div>
        ) : homeCta ? serviceField : (
          <div className="tv-form__row">
            {home ? (
              <label className="tv-field">
                <span>Website</span>
                <input name="website" maxLength={300} placeholder="https://" />
              </label>
            ) : (
              <label className="tv-field">
                <span>Company</span>
                <input name="company" maxLength={120} placeholder="Company name" />
              </label>
            )}
            {serviceField}
          </div>
        )}
        <label className="tv-field">
          <span>Project details</span>
          <textarea
            name="message"
            rows={textareaRows}
            required
            minLength={5}
            maxLength={5000}
            placeholder={
              contact
                ? "Timeline, tech stack, links—anything that helps."
                : homeCta
                  ? "Scope, timeline, budget, and any useful links."
                  : "Tell us about your goals, timeline, and any context that helps."
            }
          />
        </label>
        <button
          type="submit"
          className={`tv-btn tv-btn--accent tv-btn--lg tv-form__submit${homeCta ? " tv-form__submit--full" : ""}`}
          disabled={submitting}
        >
          {submitting ? "Sending…" : contact ? "Send message" : homeCta ? "Submit Request" : home ? "Send Message" : "Get a Quote"}
          {!contact && !homeCta && <span className="tv-btn__icon" aria-hidden>→</span>}
        </button>
        {feedback && (
          <p className={`tv-form__feedback tv-form__feedback--${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>
            {feedback.message}
          </p>
        )}
      </form>
    </div>
  );
}
