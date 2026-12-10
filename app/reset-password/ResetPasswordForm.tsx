"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";

type FormFeedback = { type: "success" | "error"; message: string };

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(
    token ? null : { type: "error", message: "This reset link is missing or invalid. Please request a new one." },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    const form = event.currentTarget;
    const formData = new FormData(form);

    const password = String(formData.get("password") || "");
    const confirm = String(formData.get("confirmPassword") || "");
    if (password !== confirm) {
      setFeedback({ type: "error", message: "Passwords do not match." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
            ? result.error
            : "We couldn’t reset your password. Please try again.";
        setFeedback({ type: "error", message });
        return;
      }

      // Redirect to login with a success flag.
      router.push("/login?reset=1");
    } catch (error) {
      console.error("Reset password request failed:", error);
      setFeedback({ type: "error", message: "We couldn’t reset your password. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account"
      title={<>Set a new<br />password.</>}
      lead="Choose a strong password to secure your Tekvers account."
      footer={
        <p className="tv-auth__alt">
          <Link href="/forgot-password" className="tv-auth__link">Request a new reset link</Link>
        </p>
      }
    >
      <h2 className="tv-contact-card__title">New password</h2>
      <p className="tv-contact-card__sub">Your new password must be at least 8 characters.</p>

      <form className="tv-form" onSubmit={handleSubmit}>
        <label className="tv-field">
          <span>New password</span>
          <input name="password" type="password" required minLength={8} maxLength={128} placeholder="At least 8 characters" autoComplete="new-password" disabled={!token} />
        </label>
        <label className="tv-field">
          <span>Confirm new password</span>
          <input name="confirmPassword" type="password" required minLength={8} maxLength={128} placeholder="Repeat password" autoComplete="new-password" disabled={!token} />
        </label>

        <button type="submit" className="tv-btn tv-btn--accent tv-btn--lg" style={{ alignSelf: "flex-start" }} disabled={submitting || !token}>
          {submitting ? "Updating…" : "Update password"} <span className="tv-btn__icon" aria-hidden>→</span>
        </button>

        {feedback && (
          <p className={`tv-form__feedback tv-form__feedback--${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>
            {feedback.message}
          </p>
        )}
      </form>
    </AuthShell>
  );
}
