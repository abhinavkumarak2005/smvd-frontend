"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import AuthModal from "@/components/AuthModal";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Services",  href: "#services"    },
  { label: "Book",      href: "#booking"      },
  { label: "Donate",    href: "#donate"       },
  { label: "History",   href: "#history"      },
];

export default function Navbar() {
  const navRef       = useRef<HTMLElement>(null);
  const router       = useRouter();
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [authOpen,   setAuthOpen]   = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef  = useRef<HTMLDivElement>(null);

  const { user, token, logout, hasAdminAccess, isAuthenticated } = useAuthStore();

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [userMenuOpen]);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMenuOpen(false);
  };

  const displayName = user?.full_name?.split(" ")[0] ?? user?.email?.split("@")[0] ?? "User";
  const initials    = user?.full_name
    ? user.full_name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav py-3" : "py-5"
        }`}
        style={{ opacity: 0 }}
      >
        <div className="max-w-7xl mx-auto px-[var(--gutter)] flex items-center justify-between">

          {/* ── Logo ─────────────────────────────────── */}
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-heading text-gold-primary text-xl font-semibold tracking-wide group-hover:text-gold-light transition-colors duration-300">
              Manakula Vinayagar
            </span>
            <span className="font-mono text-[10px] text-ivory-dim tracking-[0.2em] uppercase mt-0.5">
              Sri Devasthanam · Puducherry
            </span>
          </Link>

          {/* ── Desktop Links ─────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="relative font-body text-sm font-medium text-ivory-muted hover:text-ivory transition-colors duration-200
                    before:absolute before:-bottom-1 before:left-0 before:h-px before:w-0 before:bg-gold-primary
                    before:transition-all before:duration-300 before:ease-[var(--ease-out-expo)]
                    hover:before:w-full"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Right CTA area ────────────────────────── */}
          <div className="flex items-center gap-3">

            {isAuthenticated() ? (
              /* ── Authenticated state ── */
              <div className="hidden sm:flex items-center gap-2">
                {/* Admin Dashboard button — only for admin roles */}
                {hasAdminAccess() && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gold-primary/30 text-gold-primary text-xs font-medium
                      hover:bg-gold-primary/10 transition-all duration-200"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 0v10m0-10a2 2 0 012 2h2a2 2 0 012-2V7" />
                    </svg>
                    Admin Portal
                    <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                )}

                {/* User avatar menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-gold-primary/30 transition-all duration-200"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold-primary/20 border border-gold-primary/40 flex items-center justify-center text-[10px] font-bold text-gold-primary">
                      {initials}
                    </div>
                    <span className="text-ivory text-xs font-medium">{displayName}</span>
                    <svg className={`w-3 h-3 text-ivory-dim transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  {/* Dropdown */}
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 glass rounded-card shadow-card-elevated py-1 z-50">
                      <div className="px-4 py-2.5 border-b border-white/5">
                        <p className="text-xs font-semibold text-ivory truncate">{user?.full_name || user?.email}</p>
                        <p className="text-[10px] font-mono text-gold-primary uppercase tracking-wider mt-0.5">{user?.role}</p>
                      </div>
                      <Link href="/my-bookings" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-ivory-muted hover:text-ivory hover:bg-white/5 transition-all duration-150">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                        My Bookings
                      </Link>
                      <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-ivory-muted hover:text-ivory hover:bg-white/5 transition-all duration-150">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Profile
                      </Link>
                      {hasAdminAccess() && (
                        <Link href="/admin" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gold-primary hover:bg-gold-primary/10 transition-all duration-150">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
                          Admin Portal
                        </Link>
                      )}
                      <div className="border-t border-white/5 mt-1">
                        <button onClick={handleLogout}
                          className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-ivory-muted hover:text-maroon hover:bg-maroon/5 transition-all duration-150">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" /></svg>
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* ── Unauthenticated state ── */
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => setAuthOpen(true)}
                  className="btn-ghost px-4 py-2 text-sm"
                >
                  Sign in
                </button>
                <Link href="#booking" className="btn-primary px-5 py-2.5 text-sm flex items-center gap-1.5">
                  Book Now
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-ivory-muted hover:text-gold-primary transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu ──────────────────────────────── */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <div className="absolute inset-0 bg-bg-deep/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-[var(--nav-h)] left-0 right-0 glass p-8 transition-all duration-500 ${
          menuOpen ? "translate-y-0" : "-translate-y-4"
        }`}>
          <ul className="flex flex-col gap-5 mb-6">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} onClick={() => setMenuOpen(false)}
                  className="font-heading text-3xl text-ivory hover:text-gold-primary transition-colors duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {isAuthenticated() ? (
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-primary/20 border border-gold-primary/40 flex items-center justify-center text-xs font-bold text-gold-primary">
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ivory">{user?.full_name || user?.email}</p>
                  <p className="text-[10px] font-mono text-gold-primary uppercase tracking-wider">{user?.role}</p>
                </div>
              </div>
              {hasAdminAccess() && (
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="btn-ghost w-full text-center py-2.5 text-sm text-gold-primary border-gold-primary/30">
                  Admin Portal →
                </Link>
              )}
              <Link href="/my-bookings" onClick={() => setMenuOpen(false)} className="btn-ghost w-full text-center py-2.5 text-sm block">
                My Bookings
              </Link>
              <button onClick={handleLogout} className="w-full text-center text-xs text-ivory-dim hover:text-maroon transition-colors py-2">
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
              <Link href="#booking" onClick={() => setMenuOpen(false)} className="btn-primary text-center px-6 py-3 text-base">
                Book a Service
              </Link>
              <button onClick={() => { setMenuOpen(false); setAuthOpen(true); }}
                className="btn-ghost w-full py-3 text-base">
                Sign in
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Auth Modal ────────────────────────────────── */}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
