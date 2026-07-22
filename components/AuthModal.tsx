"use client";

// ─── Auth Modal ───────────────────────────────────────────────────────────────
// Email + Password login only (OTP not configured yet).
// Opens as a bottom-sheet on mobile, centered modal on desktop.
// Matches the dark gold temple aesthetic of the main site.

import { useState, useEffect, useRef } from "react";
import { useAuthStore } from "@/lib/auth-store";
import gsap from "gsap";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional: redirect path after successful login */
  redirectTo?: string;
}

export default function AuthModal({ isOpen, onClose, redirectTo }: AuthModalProps) {
  const overlayRef  = useRef<HTMLDivElement>(null);
  const panelRef    = useRef<HTMLDivElement>(null);

  const { login, isLoading, error, clearError, user } = useAuthStore();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Close on escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // GSAP entrance / exit
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    if (isOpen) {
      gsap.set(overlayRef.current, { display: "flex" });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
      gsap.fromTo(panelRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    } else {
      gsap.to(panelRef.current, { opacity: 0, y: 16, scale: 0.97, duration: 0.2, ease: "power2.in" });
      gsap.to(overlayRef.current, {
        opacity: 0, duration: 0.2, delay: 0.1, ease: "power2.in",
        onComplete: () => gsap.set(overlayRef.current!, { display: "none" }),
      });
    }
  }, [isOpen]);

  // Auto-close on successful login
  useEffect(() => {
    if (user) {
      onClose();
      if (redirectTo) window.location.href = redirectTo;
    }
  }, [user, onClose, redirectTo]);

  // Clear error when inputs change
  useEffect(() => { clearError(); }, [email, password, clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    await login(email.trim().toLowerCase(), password);
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] items-center justify-center p-4 bg-bg-deep/80 backdrop-blur-md"
      style={{ display: "none" }}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-md glass rounded-card p-8 shadow-card-elevated"
        style={{ opacity: 0 }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-ivory-dim hover:text-ivory transition-colors duration-200"
          aria-label="Close"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-primary opacity-70 mb-2">
            Sri Manakula Vinayagar Devasthanam
          </p>
          <h2 className="font-heading text-3xl text-ivory font-semibold leading-tight">
            Sign in
          </h2>
          <p className="font-body text-sm text-ivory-muted mt-2">
            Access your bookings and sacred services
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-ivory-muted mb-1.5" htmlFor="auth-email">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="input-divine w-full px-4 py-3 text-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-ivory-muted mb-1.5" htmlFor="auth-password">
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="input-divine w-full px-4 py-3 text-sm pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory-dim hover:text-ivory transition-colors duration-200"
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-card bg-maroon/15 border border-maroon/25">
              <svg className="w-4 h-4 text-maroon shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <p className="text-xs text-maroon leading-relaxed">{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading || !email || !password}
            className="btn-primary w-full py-3.5 text-sm font-semibold mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Signing in…
              </span>
            ) : "Sign in"}
          </button>
        </form>

        {/* OTP notice */}
        <p className="mt-5 text-center text-[11px] text-ivory-dim leading-relaxed">
          Phone OTP login coming soon.{" "}
          <span className="text-gold-primary">Contact the temple to set up your account.</span>
        </p>
      </div>
    </div>
  );
}
