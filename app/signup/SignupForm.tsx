"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useAuth } from "@/components/auth/AuthProvider";

type FormFeedback = { type: "success" | "error"; message: string };

export function SignupForm() {
  const { notify } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const password = String(formData.get("password") || "");
    const confirm = String(formData.get("confirmPassword") || "");
    if (password !== confirm) {
      setFeedback({ type: "error", message: "Passwords do not match." });
      notify("error", "Passwords do not match.");
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company"),
          password,
        }),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
            ? result.error
            : "We couldn’t create your account. Please try again.";
        setFeedback({ type: "error", message });
        notify("error", message);
        return;
      }

      const message =
        typeof result === "object" && result !== null && "message" in result && typeof result.message === "string"
          ? result.message
          : "Account created. Please check your email to verify your account.";
      const email =
        typeof result === "object" && result !== null && "email" in result && typeof result.email === "string"
          ? result.email
          : String(formData.get("email") || "");

      form.reset();
      setSubmittedEmail(email);
      setFeedback({ type: "success", message });
      notify("success", "Verification email sent. Please check your inbox (and spam folder).");
    } catch (error) {
      console.error("Signup request failed:", error);
      setFeedback({ type: "error", message: "We couldn’t create your account. Please try again." });
      notify("error", "We couldn’t create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account"
      title={<>Create your<br />account.</>}
      lead="Join Tekvers and get a single place to work with our team on the products that matter to your business."
      footer={
        <p className="tv-auth__alt">
          Already have an account? <Link href="/login" className="tv-auth__link">Log in</Link>
        </p>
      }
    >
      <h2 className="tv-contact-card__title">Sign up</h2>
      <p className="tv-contact-card__sub">It only takes a minute to get started.</p>

      {submittedEmail ? (
        <div className="tv-form">
          <div className="tv-form__feedback tv-form__feedback--success" role="status">
            {feedback?.message || "Verification email sent."}
          </div>
          <p className="tv-auth__note" style={{ marginTop: 0 }}>
            We sent a verification link to <strong>{submittedEmail}</strong>. Open the link in that email to activate your account, then sign in.
          </p>
          <p className="tv-auth__note" style={{ marginTop: 0 }}>
            Didn&apos;t get it? Check your <strong>Spam/Junk</strong> folder (Gmail may filter first-time verification emails), or{" "}
            <button
              type="button"
              className="tv-auth__link"
              onClick={() => {
                setSubmittedEmail(null);
                setFeedback(null);
              }}
              style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }}
            >
              try a different email
            </button>
            .
          </p>
          <Link href="/login" className="tv-btn tv-btn--accent tv-btn--lg" style={{ alignSelf: "flex-start" }}>
            Go to login <span className="tv-btn__icon" aria-hidden>→</span>
          </Link>
        </div>
      ) : (
        <form className="tv-form" onSubmit={handleSubmit}>
          <div className="tv-form__row">
            <label className="tv-field">
              <span>Full name</span>
              <input name="name" required minLength={2} maxLength={120} placeholder="Your name" autoComplete="name" />
            </label>
            <label className="tv-field">
              <span>Work email</span>
              <input name="email" type="email" required maxLength={254} placeholder="you@company.com" autoComplete="email" />
            </label>
          </div>

          <label className="tv-field">
            <span>Company <span className="tv-field__optional">(optional)</span></span>
            <input name="company" maxLength={120} placeholder="Company name" autoComplete="organization" />
          </label>

          <div className="tv-form__row">
            <label className="tv-field">
              <span>Password</span>
              <input name="password" type="password" required minLength={8} maxLength={128} placeholder="At least 8 characters" autoComplete="new-password" />
            </label>
            <label className="tv-field">
              <span>Confirm password</span>
              <input name="confirmPassword" type="password" required minLength={8} maxLength={128} placeholder="Repeat password" autoComplete="new-password" />
            </label>
          </div>

          <p className="tv-auth__note">
            By creating an account, you agree to our <Link href="/terms" className="tv-auth__link">Terms</Link> and{" "}
            <Link href="/privacy" className="tv-auth__link">Privacy Policy</Link>.
          </p>

          <button type="submit" className="tv-btn tv-btn--accent tv-btn--lg" style={{ alignSelf: "flex-start" }} disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"} <span className="tv-btn__icon" aria-hidden>→</span>
          </button>

          {feedback && (
            <p className={`tv-form__feedback tv-form__feedback--${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>
              {feedback.message}
            </p>
          )}
        </form>
      )}
    </AuthShell>
  );
}
