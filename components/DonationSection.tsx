"use client";

// ─── E-Undiyal Donation Section ───────────────────────────────────────────────
// Completely independent from Bookings — matching backend's E-Undiyal architecture

import { useState, useRef, useEffect } from "react";
import { FileText, Mail, Heart, Lock } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRESET_AMOUNTS = [108, 501, 1001, 2001, 5001, 10001];

export default function DonationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [amount, setAmount]  = useState<number | "">(501);
  const [custom, setCustom]  = useState(false);
  const [name, setName]      = useState("");
  const [phone, setPhone]    = useState("");
  const [email, setEmail]    = useState("");
  const [want80G, setWant80G] = useState(false);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal-item");
    if (!els) return;
    gsap.fromTo(els,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const handlePreset = (val: number) => {
    setAmount(val);
    setCustom(false);
  };

  const displayAmount = amount === "" ? "₹0" : `₹${Number(amount).toLocaleString("en-IN")}`;

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] rounded-full bg-saffron/10 blur-[100px] pointer-events-none" />

      {/* Donation Form */}
      <div className="relative glass rounded-3xl p-6 shadow-card-elevated border border-white/10 bg-[#1A1410]/80 backdrop-blur-xl">
        
        {/* Amount display */}
        <div className="text-center mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2 font-semibold">Select Offering Amount</p>
          <div className="flex justify-center items-baseline gap-1">
            <span className="font-heading text-3xl text-saffron/80">₹</span>
            <p className="font-heading text-6xl text-saffron font-light tracking-tight">
              {amount === "" ? "0" : Number(amount).toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Preset amounts */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {PRESET_AMOUNTS.map((val) => (
            <button
              key={val}
              onClick={() => handlePreset(val)}
              className={`py-3 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                amount === val && !custom
                  ? "border-saffron bg-saffron/20 text-saffron shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-105"
                  : "border-white/10 bg-white/5 text-ivory-dim hover:border-saffron/50 hover:bg-white/10"
              }`}
            >
              ₹{val.toLocaleString("en-IN")}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <button
          onClick={() => { setCustom(true); setAmount(""); }}
          className={`w-full mb-6 py-3 rounded-xl text-sm font-medium border transition-all duration-300 ${
            custom
              ? "border-saffron bg-saffron/10 text-saffron"
              : "border-white/10 bg-transparent text-ivory-dim hover:border-saffron/50 hover:bg-white/5"
          }`}
        >
          {custom ? "Enter custom amount below" : "Or enter custom amount"}
        </button>

        {custom && (
          <div className="mb-6 animate-in slide-in-from-top-2 fade-in duration-300">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-saffron font-heading text-xl">₹</span>
              <input
                type="number"
                min={1}
                placeholder="Enter amount"
                value={amount}
                onChange={e => setAmount(e.target.value ? Number(e.target.value) : "")}
                className="w-full pl-10 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-xl text-ivory text-lg focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Donor details (Compact Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder="Full Name *"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:outline-none focus:border-gold-primary transition-colors"
            />
          </div>
          <div>
            <input
              type="tel"
              placeholder="Phone Number *"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:outline-none focus:border-gold-primary transition-colors"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Email (for receipt)"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:outline-none focus:border-gold-primary transition-colors"
            />
          </div>
        </div>

        {/* 80G toggle */}
        <label className="flex items-center gap-3 cursor-pointer mb-8 p-3.5 bg-black/30 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
          <div
            onClick={() => setWant80G(!want80G)}
            className={`w-11 h-6 rounded-full relative transition-colors duration-300 ${want80G ? "bg-saffron" : "bg-white/10"}`}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${want80G ? "translate-x-5" : ""}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-ivory">Request 80G Tax Certificate</p>
            <p className="text-[10px] text-ivory-dim mt-0.5">Eligible for income tax exemption under Section 80G</p>
          </div>
        </label>

        {/* Submit */}
        <button
          disabled={!amount || Number(amount) < 1 || !name || !phone}
          onClick={() => alert("This is a UI demo. Payment integration coming soon!")}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8A1F11] to-[#5A1209] text-white text-base font-bold shadow-lg hover:shadow-xl hover:from-[#A02414] hover:to-[#70160B] transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-[#D4AF37]/30"
        >
          Complete Donation {amount ? `(₹${Number(amount).toLocaleString("en-IN")})` : ""}
        </button>
      </div>
    </div>
  );
}
