"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import AuthModal from "@/components/AuthModal";
import { Flame, PhoneCall, ChevronDown, Landmark, ScrollText, LogOut, HandHeart, Menu, X } from "lucide-react";

interface PortalHeaderProps {
  onOpenBooking?: (serviceId?: string) => void;
  onOpenDonate?: () => void;
}

export default function PortalHeader({ onOpenBooking, onOpenDonate }: PortalHeaderProps) {
  const router = useRouter();
  const [authOpen, setAuthOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "TA">("EN");
  const [mounted, setMounted] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { user, logout, hasAdminAccess, isAuthenticated } = useAuthStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    router.refresh();
  };

  const navItems = [
    { label: lang === "EN" ? "Home" : "முகப்பு", href: "#home" },
    { label: lang === "EN" ? "Darshan Booking" : "தரிசனம்", href: "#services", onClick: () => onOpenBooking?.() },
    { label: lang === "EN" ? "Special Poojas" : "சிறப்பு பூஜைகள்", href: "#services", onClick: () => onOpenBooking?.() },
    { label: lang === "EN" ? "Donations (E-Undiyal)" : "மின்-உண்டியல்", href: "#donate", onClick: () => onOpenDonate?.() },
    { label: lang === "EN" ? "Festivals" : "திருவிழாக்கள்", href: "#festivals" },
    { label: lang === "EN" ? "Temple Timings" : "நடை திறப்பு நேரம்", href: "#timings" },
    { label: lang === "EN" ? "Information" : "தகவல்கள்", href: "#info" },
    { label: lang === "EN" ? "Gallery" : "புகைப்படங்கள்", href: "#gallery" },
    { label: lang === "EN" ? "Contact" : "தொடர்புக்கு", href: "#contact" },
  ];

  return (
    <header className="w-full z-50 relative">
      {/* ── 1. Top Bar (Temple Branding & Quick Info) ── */}
      <div className="bg-[#5A1209] text-[#F8F6F1] border-b border-[#D4AF37]/30 px-4 py-2 md:py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Left: Temple Logo & Titles */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#E07A00] to-[#8A1F11] p-[2px] shadow-lg shrink-0">
              <div className="w-full h-full rounded-full bg-[#100D0A] flex items-center justify-center text-xl md:text-2xl text-[#D4AF37] font-serif font-bold">
                ॐ
              </div>
            </div>
            <div>
              <h1 className="font-heading text-lg md:text-2xl text-[#F6C453] font-bold tracking-wide leading-tight">
                {lang === "EN" ? "Sri Manakula Vinayagar Devasthanam" : "அருள்மிகு மணகுள விநாயகர் தேவஸ்தானம்"}
              </h1>
              <p className="text-[11px] md:text-xs text-[#C8BFB0] tracking-wider uppercase font-mono">
                {lang === "EN" ? "Puducherry Official Online Portal · E-Undiyal & Pooja Booking" : "புதுச்சேரி அதிகாரப்பூர்வ ஆன்லைன் இணையதளம்"}
              </p>
            </div>
          </div>

          {/* Right: Helpline, Language & User Controls */}
          <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center text-xs">
            {/* Timings badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-[#8A1F11]/60 border border-[#D4AF37]/20 rounded-full text-[#F8F6F1]">
              <Flame className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{lang === "EN" ? "Darshan: 6:00 AM - 9:30 PM" : "தரிசனம்: காலை 6:00 - இரவு 9:30"}</span>
            </div>

            {/* Helpline */}
            <div className="hidden sm:flex items-center gap-1 text-[#C8BFB0]">
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="font-mono">+91 413 233 6544</span>
            </div>

            {/* Language Selector */}
            <div className="flex items-center bg-[#241A12] border border-[#D4AF37]/30 rounded-full p-0.5">
              <button
                onClick={() => setLang("EN")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  lang === "EN" ? "bg-[#D4AF37] text-[#0A0806]" : "text-[#C8BFB0] hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("TA")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  lang === "TA" ? "bg-[#D4AF37] text-[#0A0806]" : "text-[#C8BFB0] hover:text-white"
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* User Auth Controls */}
            {isAuthenticated() && user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#8A1F11] hover:bg-[#A82515] border border-[#D4AF37]/40 rounded-full text-[#F8F6F1] font-medium transition-all shadow-sm"
                >
                  <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#0A0806] font-bold text-[10px] flex items-center justify-center">
                    {(user.full_name || user.email || "U")[0].toUpperCase()}
                  </span>
                  <span className="max-w-[100px] truncate">{user.full_name || user.email.split("@")[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-[#1A1410] border border-[#D4AF37]/30 rounded-xl shadow-2xl py-2 z-50 text-sm">
                    <div className="px-4 py-2 border-b border-white/10">
                      <p className="font-semibold text-[#F8F6F1] truncate">{user.full_name || "Devotee"}</p>
                      <p className="text-[11px] text-[#8A7F72] truncate">{user.email || user.phone}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[9px] font-mono uppercase bg-[#D4AF37]/20 text-[#D4AF37] rounded">
                        {user.role}
                      </span>
                    </div>

                    {mounted && hasAdminAccess() && (
                      <Link
                        href="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-[#F6C453] hover:bg-white/5 font-medium transition-colors"
                      >
                        <Landmark className="w-4 h-4" /> Admin Portal →
                      </Link>
                    )}

                    <a
                      href="#my-bookings"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-[#F8F6F1] hover:bg-white/5 transition-colors"
                    >
                      <ScrollText className="w-4 h-4" /> My Bookings & Receipts
                    </a>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 text-left px-4 py-2 text-red-400 hover:bg-red-500/10 transition-colors border-t border-white/5 mt-1"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#F6C453] text-[#0A0806] hover:from-[#F6C453] hover:to-[#D4AF37] font-semibold rounded-full shadow-md transition-all text-xs"
              >
                <HandHeart className="w-3.5 h-3.5" />
                <span>{lang === "EN" ? "Sign In / Register" : "உள்நுழைய"}</span>
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ── 2. Sticky Main Navigation Bar ── */}
      <nav className="bg-[#8A1F11] border-b-2 border-[#D4AF37] shadow-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-12 md:h-14">
          
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2 overflow-x-auto w-full justify-center">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={item.onClick}
                className="px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium text-[#F8F6F1] hover:bg-[#5A1209] hover:text-[#F6C453] transition-all whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center justify-between w-full">
            <span className="text-xs font-semibold text-[#F6C453] uppercase tracking-wider">
              {lang === "EN" ? "Temple Navigation" : "வழிசெலுத்தல்"}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F8F6F1] hover:text-[#D4AF37] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#5A1209] border-t border-[#D4AF37]/30 px-4 py-3 space-y-1 shadow-2xl">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={() => {
                  item.onClick?.();
                  setMobileMenuOpen(false);
                }}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#F8F6F1] hover:bg-[#8A1F11] hover:text-[#F6C453] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Auth Modal (Preserved 100% functionality) */}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
