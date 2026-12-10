"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";

type FormFeedback = { type: "success" | "error"; message: string };

export function ForgotPasswordForm() {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [resetUrl, setResetUrl] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setFeedback(null);
    setResetUrl(null);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
            ? result.error
            : "We couldn’t process your request. Please try again.";
        setFeedback({ type: "error", message });
        return;
      }

      const message =
        typeof result === "object" && result !== null && "message" in result && typeof result.message === "string"
          ? result.message
          : "If an account exists for that email, we’ve generated a password reset link.";
      setFeedback({ type: "success", message });

      if (typeof result === "object" && result !== null && "resetUrl" in result && typeof result.resetUrl === "string") {
        setResetUrl(result.resetUrl);
      }
    } catch (error) {
      console.error("Forgot password request failed:", error);
      setFeedback({ type: "error", message: "We couldn’t process your request. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account"
      title={<>Reset your<br />password.</>}
      lead="Enter the email you use for Tekvers and we’ll help you set a new password."
      footer={
        <p className="tv-auth__alt">
          Remembered it? <Link href="/login" className="tv-auth__link">Back to log in</Link>
        </p>
      }
    >
      <h2 className="tv-contact-card__title">Forgot password</h2>
      <p className="tv-contact-card__sub">We’ll generate a secure reset link for your account.</p>

      <form className="tv-form" onSubmit={handleSubmit}>
        <label className="tv-field">
          <span>Work email</span>
          <input name="email" type="email" required maxLength={254} placeholder="you@company.com" autoComplete="email" />
        </label>

        <button type="submit" className="tv-btn tv-btn--accent tv-btn--lg" style={{ alignSelf: "flex-start" }} disabled={submitting}>
          {submitting ? "Sending…" : "Send reset link"} <span className="tv-btn__icon" aria-hidden>→</span>
        </button>

        {feedback && (
          <p className={`tv-form__feedback tv-form__feedback--${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>
            {feedback.message}
          </p>
        )}

        {resetUrl && (
          <div className="tv-auth__devlink" role="status">
            <p className="tv-auth__devlink-label">Dev reset link (email delivery not configured)</p>
            <a className="tv-auth__devlink-url" href={resetUrl}>{resetUrl}</a>
          </div>
        )}
      </form>
    </AuthShell>
  );
}
