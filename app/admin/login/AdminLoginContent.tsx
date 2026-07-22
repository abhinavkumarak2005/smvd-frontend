"use client";

// Admin login content — shown when user is not authenticated or lacks admin role.
// Email + password only (matching main site constraint: no OTP yet).

import { useState } from "react";
import { useAuthStore } from "@/lib/auth-store";

export default function AdminLoginContent() {
  const { login, isLoading, error, clearError } = useAuthStore();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    await login(email.trim().toLowerCase(), password);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--admin-canvas)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
    }}>
      <div style={{ width: "100%", maxWidth: "400px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px", textAlign: "center" }}>
          <div style={{
            width: 48, height: 48,
            background: "#0a0a0a",
            borderRadius: "var(--admin-r-nested)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <svg style={{ width: 24, height: 24, color: "#fafafa" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: 600, letterSpacing: "-0.025em", color: "var(--admin-ink)", margin: "0 0 4px" }}>
            SMVD Admin Portal
          </h1>
          <p style={{ fontSize: "14px", color: "var(--admin-mid)", margin: 0 }}>
            Sri Manakula Vinayagar Devasthanam
          </p>
        </div>

        {/* Card */}
        <div className="admin-card">
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "var(--admin-ink)", marginBottom: "6px" }}>
                Email address
              </label>
              <input
                type="email"
                className="admin-input"
                placeholder="admin@smvd.org"
                value={email}
                onChange={e => { setEmail(e.target.value); clearError(); }}
                required
                autoComplete="email"
                autoFocus
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "var(--admin-ink)", marginBottom: "6px" }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  className="admin-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => { setPassword(e.target.value); clearError(); }}
                  required
                  autoComplete="current-password"
                  style={{ paddingRight: "40px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--admin-mid)", padding: 4, display: "flex",
                  }}
                  aria-label="Toggle password"
                >
                  <svg style={{ width: 14, height: 14 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {showPass
                      ? <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                      : <><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></>
                    }
                  </svg>
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                display: "flex", alignItems: "flex-start", gap: "8px",
                padding: "10px 12px",
                background: "rgba(231,0,11,0.05)",
                border: "1px solid rgba(231,0,11,0.2)",
                borderRadius: "var(--admin-r-nested)",
              }}>
                <svg style={{ width: 14, height: 14, color: "var(--admin-ember)", flexShrink: 0, marginTop: 1 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <p style={{ fontSize: "13px", color: "var(--admin-ember)", margin: 0, lineHeight: 1.4 }}>{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="admin-btn-primary"
              disabled={isLoading || !email || !password}
              style={{ width: "100%", marginTop: "4px", height: "40px", fontSize: "14px" }}
            >
              {isLoading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="admin-spinner" />
                  Signing in…
                </span>
              ) : "Sign in to Admin Portal"}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: "center", fontSize: "12px", color: "var(--admin-mid)", marginTop: "16px" }}>
          This portal is restricted to authorised staff only.
        </p>
      </div>
    </div>
  );
}
