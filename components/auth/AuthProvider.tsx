"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type AuthUser = { id: string; name: string; email: string; company: string };
type ToastType = "success" | "error" | "info";
type Toast = { id: number; type: ToastType; message: string };

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  logout: () => Promise<void>;
  notify: (type: ToastType, message: string) => void;
};

const STORAGE_KEY = "tv_user";

function readStoredUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeStoredUser(user: AuthUser | null) {
  try {
    if (user) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable (private mode / quota) – ignore */
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  // Keep state and localStorage in sync (only non-sensitive profile data is stored;
  // the session token lives in an httpOnly cookie).
  const setUser = useCallback((next: AuthUser | null) => {
    setUserState(next);
    writeStoredUser(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    // Show the stored user instantly, then confirm with the server.
    const stored = readStoredUser();
    if (stored) setUserState(stored);

    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { user: AuthUser | null }) => { if (!cancelled) setUser(data.user ?? null); })
      .catch(() => { /* offline: keep the stored user */ })
      .finally(() => { if (!cancelled) setLoading(false); });
    // Stay in sync with login/logout in other tabs.
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setUserState(readStoredUser());
    };
    window.addEventListener("storage", onStorage);
    return () => { cancelled = true; window.removeEventListener("storage", onStorage); };
  }, [setUser]);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const notify = useCallback((type: ToastType, message: string) => {
    const id = nextId.current++;
    setToasts((t) => [...t.slice(-2), { id, type, message }]);
    setTimeout(() => dismiss(id), 5000);
  }, [dismiss]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null); // also removes the credentials from localStorage
      notify("success", "You have been logged out.");
    } catch {
      notify("error", "We couldn’t log you out. Please try again.");
    }
  }, [notify, setUser]);

  const value = useMemo(() => ({ user, loading, setUser, logout, notify }), [user, loading, setUser, logout, notify]);

  return (
    <AuthContext.Provider value={value}>
      {children}
      <div className="tv-toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`tv-toast tv-toast--${t.type}`} role={t.type === "error" ? "alert" : "status"}>
            <span className="tv-toast__icon" aria-hidden>{t.type === "success" ? "✓" : t.type === "error" ? "!" : "i"}</span>
            <span className="tv-toast__msg">{t.message}</span>
            <button type="button" className="tv-toast__close" aria-label="Dismiss notification" onClick={() => dismiss(t.id)}>×</button>
          </div>
        ))}
      </div>
    </AuthContext.Provider>
  );
}
