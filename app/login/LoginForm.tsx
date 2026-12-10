"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useAuth, type AuthUser } from "@/components/auth/AuthProvider";

type FormFeedback = { type: "success" | "error"; message: string };

export function LoginForm() {
  const router = useRouter();
  const { setUser, notify } = useAuth();
  const searchParams = useSearchParams();
  const reset = searchParams.get("reset");
  const next = searchParams.get("next");

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(
    reset === "1" ? { type: "success", message: "Your password has been reset. Please sign in." } : null,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
            ? result.error
            : "We couldn’t sign you in. Please check your details and try again.";
        setFeedback({ type: "error", message });
        notify("error", message);
        return;
      }

      const { user } = result as { user: AuthUser };
      setUser(user);
      notify("success", `Welcome back, ${user.name.split(" ")[0]}! You are now logged in.`);

      // Successful login: take the user home (or to a requested next path).
      const destination = next && next.startsWith("/") ? next : "/";
      router.push(destination);
      router.refresh();
    } catch (error) {
      console.error("Login request failed:", error);
      setFeedback({ type: "error", message: "We couldn’t sign you in. Please try again." });
      notify("error", "We couldn’t sign you in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account"
      title={<>Welcome<br />back.</>}
      lead="Sign in to your Tekvers account to continue."
      footer={
        <p className="tv-auth__alt">
          Don’t have an account? <Link href="/signup" className="tv-auth__link">Create one</Link>
        </p>
      }
    >
      <h2 className="tv-contact-card__title">Log in</h2>
      <p className="tv-contact-card__sub">Enter your email and password to access your account.</p>

      <form className="tv-form" onSubmit={handleSubmit}>
        <label className="tv-field">
          <span>Work email</span>
          <input name="email" type="email" required maxLength={254} placeholder="you@company.com" autoComplete="email" />
        </label>

        <label className="tv-field">
          <span className="tv-field__label-row">
            <span>Password</span>
            <Link href="/forgot-password" className="tv-auth__link tv-auth__link--muted">Forgot password?</Link>
          </span>
          <input name="password" type="password" required minLength={8} maxLength={128} placeholder="Your password" autoComplete="current-password" />
        </label>

        <button type="submit" className="tv-btn tv-btn--accent tv-btn--lg" style={{ alignSelf: "flex-start" }} disabled={submitting}>
          {submitting ? "Signing in…" : "Log in"} <span className="tv-btn__icon" aria-hidden>→</span>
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
