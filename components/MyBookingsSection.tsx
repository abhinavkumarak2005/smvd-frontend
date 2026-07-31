"use client";

// ─── My Bookings Section ─────────────────────────────────────────────────────
// Shows user's booking history — mock data until backend connected

import { useRef, useEffect, useState } from "react";
import { ScrollText, ArrowRight, ShieldCheck, Mail, Lock } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Status = "confirmed" | "pending_payment" | "pending_approval" | "cancelled" | "refunded";

const MOCK_BOOKINGS = [
  {
    id: "1",
    reference: "SMV-20260710-0042",
    service: "Moolavar Abishegam",
    date: "2026-07-15",
    session: "Morning",
    persons: 2,
    status: "confirmed" as Status,
    amount: 2500,
  },
  {
    id: "2",
    reference: "SMV-20260712-0018",
    service: "Ganapathy Homam",
    date: "2026-07-20",
    session: "Morning",
    persons: 3,
    status: "pending_approval" as Status,
    amount: 5000,
  },
  {
    id: "3",
    reference: "SMV-20260705-0007",
    service: "Moolavar Sandhana Kaapu",
    date: "2026-07-10",
    session: "Morning",
    persons: 1,
    status: "cancelled" as Status,
    amount: 1500,
  },
];

const STATUS_MAP: Record<Status, { label: string; bgClass: string; textClass: string }> = {
  confirmed:        { label: "Confirmed",        bgClass: "bg-green-500/20", textClass: "text-green-400" },
  pending_payment:  { label: "Pending Payment",  bgClass: "bg-[#D4AF37]/20", textClass: "text-[#D4AF37]" },
  pending_approval: { label: "Pending Approval", bgClass: "bg-[#D4AF37]/20", textClass: "text-[#D4AF37]" },
  cancelled:        { label: "Cancelled",        bgClass: "bg-red-500/20",   textClass: "text-red-400" },
  refunded:         { label: "Refunded",         bgClass: "bg-gray-500/20",  textClass: "text-gray-400" },
};

export default function MyBookingsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phone, setPhone]  = useState("");
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".reveal-item",
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1, 
          y: 0, 
          scale: 1,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [authed]);

  return (
    <section ref={sectionRef} id="my-bookings" className="relative py-12 md:py-16 px-4 md:px-6 bg-transparent text-[#FDFBF7]">
      <div className="relative max-w-3xl mx-auto space-y-6">
        
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-4 backdrop-blur-sm">
            <ScrollText className="w-3 h-3 text-[#D4AF37]" />
            <span>Devotee Records</span>
          </div>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#FDFBF7] leading-tight">
            My <span className="text-[#D4AF37]">Bookings</span>
          </h2>
        </div>

        {!authed ? (
          /* Login gate (Doppelrand Glass) */
          <div className="reveal-item rounded-3xl bg-white/5 p-1.5 border border-white/10 shadow-xl max-w-sm mx-auto backdrop-blur-3xl">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-[#050505]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/[0.03] p-6">
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 mx-auto flex items-center justify-center mb-3">
                  <Lock className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#FDFBF7]">Secure Access</h3>
                <p className="text-xs text-[#A39A8D] mt-2">Enter your registered phone number to view your bookings.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#A39A8D] mb-2 pl-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full bg-[#101010] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                  />
                </div>
                
                <button
                  onClick={() => setAuthed(true)}
                  disabled={!phone}
                  className="group relative w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#F6C453] rounded-xl text-[#050505] font-bold text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Send OTP <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <button className="text-xs text-[#A39A8D] hover:text-[#FDFBF7] font-medium transition-colors flex items-center justify-center gap-2 w-full">
                  <Mail className="w-3.5 h-3.5" /> Sign in with Email instead
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Bookings list (Ethereal Glass Cards) */
          <div className="space-y-3">
            {MOCK_BOOKINGS.map((booking) => {
              const statusInfo = STATUS_MAP[booking.status];
              return (
                <div key={booking.id} className="reveal-item rounded-2xl bg-white/5 p-1 border border-white/5 hover:border-white/20 transition-all duration-300">
                  <div className="rounded-[calc(1rem-0.25rem)] bg-[#050505]/80 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-xl">
                    
                    {/* Left Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="font-heading font-bold text-[#FDFBF7] text-base">{booking.service}</h4>
                        <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border border-current/20 ${statusInfo.bgClass} ${statusInfo.textClass}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 md:gap-4 flex-wrap text-xs text-[#A39A8D] font-mono">
                        <span className="text-[#D4AF37]">{booking.reference}</span>
                        <span className="hidden md:inline text-white/20">|</span>
                        <span>{booking.date}</span>
                        <span className="hidden md:inline text-white/20">|</span>
                        <span>{booking.session}</span>
                        <span className="hidden md:inline text-white/20">|</span>
                        <span>{booking.persons} person{booking.persons > 1 ? "s" : ""}</span>
                      </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center justify-between md:justify-end gap-4 md:w-auto shrink-0 border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
                      <span className="font-heading font-bold text-[#FDFBF7] text-lg">
                        ₹{booking.amount.toLocaleString("en-IN")}
                      </span>
                      
                      <div className="flex items-center gap-3">
                        {booking.status === "confirmed" && (
                          <button
                            onClick={() => alert("Receipt download — coming soon!")}
                            className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs font-bold text-white transition-colors uppercase tracking-wider"
                          >
                            <ScrollText className="w-3.5 h-3.5" />
                            Receipt
                          </button>
                        )}
                        {booking.status === "confirmed" && (
                          <button
                            onClick={() => alert("Cancellation — coming soon!")}
                            className="text-[10px] font-mono uppercase tracking-widest text-[#A39A8D] hover:text-red-400 transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="reveal-item text-center pt-4">
              <button className="px-5 py-2 bg-transparent border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] rounded-full text-[10px] font-bold font-mono uppercase tracking-widest transition-colors">
                Load More History
              </button>
            </div>
            
            <div className="reveal-item mt-6 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-[11px] text-[#A39A8D]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>All booking records are cryptographically secured and digitally signed.</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
