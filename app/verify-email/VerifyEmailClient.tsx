"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useAuth, type AuthUser } from "@/components/auth/AuthProvider";

type State = { status: "loading" | "success" | "error"; message: string };

export function VerifyEmailClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, notify } = useAuth();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [state, setState] = useState<State>({
    status: "loading",
    message: "Verifying your email address…",
  });

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!token || !email) {
        setState({ status: "error", message: "This verification link is incomplete. Please use the link from your email." });
        return;
      }

      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, email }),
        });
        const data: unknown = await res.json();
        if (cancelled) return;

        if (!res.ok) {
          const message =
            typeof data === "object" && data !== null && "error" in data && typeof data.error === "string"
              ? data.error
              : "We couldn’t verify your email. The link may be invalid or expired.";
          setState({ status: "error", message });
          return;
        }

        const message =
          typeof data === "object" && data !== null && "message" in data && typeof data.message === "string"
            ? data.message
            : "Email verified successfully.";
        const user =
          typeof data === "object" && data !== null && "user" in data ? (data as { user?: AuthUser }).user : undefined;

        if (user) setUser(user);
        notify("success", message);
        setState({ status: "success", message });
        // Give the user a moment to read the message, then take them home.
        setTimeout(() => {
          if (!cancelled) {
            router.push("/");
            router.refresh();
          }
        }, 1800);
      } catch (err) {
        console.error("Verification request failed:", err);
        if (!cancelled) setState({ status: "error", message: "We couldn’t verify your email. Please try again." });
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [token, email, router, setUser, notify]);

  return (
    <AuthShell
      eyebrow="Account"
      title={<>Verify your<br />email.</>}
      lead="Confirming your email address so you can access your Tekvers account."
      footer={
        <p className="tv-auth__alt">
          Back to <Link href="/login" className="tv-auth__link">Log in</Link>
        </p>
      }
    >
      <h2 className="tv-contact-card__title">Email verification</h2>
      <p className="tv-contact-card__sub">
        {state.status === "loading" ? "Please wait a moment." : state.status === "success" ? "You’re all set." : "Something went wrong."}
      </p>

      <div
        className={`tv-form__feedback tv-form__feedback--${state.status === "error" ? "error" : "success"}`}
        role={state.status === "error" ? "alert" : "status"}
        style={{ marginTop: 0 }}
      >
        {state.message}
      </div>

      {state.status === "success" && (
        <p className="tv-auth__note" style={{ marginTop: 16 }}>
          Redirecting you to the homepage…
        </p>
      )}

      {state.status === "error" && (
        <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/signup" className="tv-btn tv-btn--accent">Create account again</Link>
          <Link href="/contact" className="tv-btn tv-btn--outline">Contact support</Link>
        </div>
      )}
    </AuthShell>
  );
}
