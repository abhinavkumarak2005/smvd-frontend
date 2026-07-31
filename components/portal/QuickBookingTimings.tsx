"use client";

import { useEffect, useRef } from "react";
import { Zap, HandHeart, Flame, Building, Coins, Lock, Clock, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface QuickBookingTimingsProps {
  onOpenBooking?: (serviceId?: string, serviceName?: string) => void;
  onOpenDonate?: () => void;
}

const SCHEDULE_ITEMS = [
  { time: "06:00 AM", name: "Ushat-Kala & Vishwaroopa Darshan", tamil: "காலை விஸ்வரூப தரிசனம்", type: "Darshan", desc: "Sanctum doors open for early morning prayers and auspicious vision of Lord Ganesha." },
  { time: "07:30 AM", name: "Moolavar Golden Abishegam", tamil: "மூலவர் தங்க அபிஷேகம்", type: "Pooja", desc: "Sacred milk, honey, sandalwood, and rosewater abhishegam for Moolavar." },
  { time: "09:00 AM", name: "Kala Sandhi Pooja & Deeparadhana", tamil: "கால சந்தி பூஜை", type: "Aarti", desc: "Morning deeparadhana accompanied by traditional nadaswaram and vedic chanting." },
  { time: "12:00 PM", name: "Uchi Kala Pooja & Maha Aarti", tamil: "உச்சிகால பூஜை", type: "Aarti", desc: "Mid-day grand pooja and distribution of sacred prasadam to devotees." },
  { time: "04:30 PM", name: "Sayarakshai Evening Pooja", tamil: "சாயரட்சை பூஜை", type: "Pooja", desc: "Evening doors re-open with special floral alankaram and bhajans." },
  { time: "07:30 PM", name: "Ardhajama Pooja & Alankaram", tamil: "அர்த்தஜாம பூஜை", type: "Aarti", desc: "Grand night deeparadhana with diamond kavasam and golden archana." },
  { time: "09:30 PM", name: "Ekanta Seva & Temple Closing", tamil: "ஏகாந்த சேவை & நடை திருக்காப்பு", type: "Closing", desc: "Final night prayer, lullaby hymns, and sanctum closure for the night." },
];

export default function QuickBookingTimings({ onOpenBooking, onOpenDonate }: QuickBookingTimingsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(".timings-header",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%"
        }}
      );

      // Staggered Timeline Items
      gsap.fromTo(".timeline-item",
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 75%"
        }}
      );

      // Quick Booking Cards Animation
      gsap.fromTo(".quick-booking-card",
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: {
            trigger: ".quick-booking-container",
            start: "top 80%"
        }}
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="timings" className="w-full py-24 md:py-32 px-4 md:px-8 bg-transparent text-[#F8F6F1] relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* ── 1. Left: Daily Temple Schedule Timeline (7 cols) ── */}
        <div className="lg:col-span-7 space-y-12">
          <div className="timings-header border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-6 backdrop-blur-sm shadow-xl">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Sanctum Schedule</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#FDFBF7] leading-tight tracking-tight">
              Daily Timings & <br/>
              <span className="text-[#D4AF37]">Pooja Schedule</span>
            </h2>
            <p className="text-sm md:text-base text-[#A39A8D] mt-4 leading-relaxed max-w-xl">
              The sanctum sanctorum remains open for pilgrims throughout the day with scheduled traditional rituals.
            </p>
          </div>

          {/* Timeline List */}
          <div className="timeline-container relative pl-8 md:pl-10 border-l border-white/10 space-y-8">
            {SCHEDULE_ITEMS.map((item, idx) => {
              const isPooja = item.type === "Pooja" || item.type === "Aarti";
              return (
                <div key={idx} className="timeline-item relative group">
                  {/* Timeline dot */}
                  <div className={`absolute -left-[37px] md:-left-[45px] top-2 w-2 h-2 rounded-full ring-4 ring-[#050505] transition-all duration-500 group-hover:scale-150 ${
                    isPooja
                      ? "bg-[#D4AF37] shadow-[0_0_15px_#D4AF37]"
                      : "bg-white/40"
                  }`} />

                  {/* Ethereal Glass Timeline Card (Doppelrand) */}
                  <div className="rounded-[2rem] bg-white/5 p-1.5 border border-white/5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-active:scale-[0.98]">
                    <div className="rounded-[calc(2rem-0.375rem)] bg-[#050505]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/[0.03] p-5 md:p-6 backdrop-blur-xl relative overflow-hidden">
                      {/* Hover subtle glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      <div className="relative z-10">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 text-white/90 font-mono font-bold text-[11px] rounded-full">
                              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {item.time}
                            </span>
                            <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm ${
                              item.type === "Darshan" ? "bg-white/10 text-white/80" :
                              item.type === "Closing" ? "bg-red-500/20 text-red-300" :
                              "bg-[#D4AF37]/20 text-[#D4AF37]"
                            }`}>
                              {item.type}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#A39A8D] font-heading font-semibold tracking-wide">
                            {item.tamil}
                          </span>
                        </div>

                        <h4 className="font-heading font-bold text-lg md:text-xl text-[#FDFBF7] group-hover:text-[#D4AF37] transition-colors duration-300">
                          {item.name}
                        </h4>
                        <p className="text-xs md:text-sm text-[#A39A8D] mt-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Festival note banner */}
          <div className="p-1 rounded-[1.5rem] bg-gradient-to-r from-[#D4AF37]/20 to-transparent">
            <div className="p-5 rounded-[calc(1.5rem-0.25rem)] bg-[#050505]/90 backdrop-blur-xl border border-white/5 flex items-center justify-center gap-3">
              <Flame className="w-5 h-5 text-[#D4AF37] animate-pulse" /> 
              <p className="text-xs md:text-sm font-medium text-[#FDFBF7]">
                <strong className="text-[#D4AF37]">Note on Festivals:</strong> During Vinayagar Chaturthi, Brahmotsavam, and Pradosham days, sanctum doors remain continuously open without mid-day closure.
              </p>
            </div>
          </div>
        </div>
        
        {/* ── 2. Right: Quick Booking Section (5 cols) ── */}
        <div className="quick-booking-container lg:col-span-5 rounded-[2.5rem] bg-white/5 p-2 border border-white/10 shadow-2xl backdrop-blur-3xl sticky top-24">
          <div className="rounded-[calc(2.5rem-0.5rem)] bg-[#050505]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/[0.03] p-6 md:p-8">
            
            <div className="border-b border-white/10 pb-6 mb-6">
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold tracking-[0.2em] text-[#D4AF37] uppercase mb-3">
                <Zap className="w-3.5 h-3.5" />
                <span>Instant Devotional Portal</span>
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#FDFBF7] leading-tight">
                Quick Offerings
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => onOpenBooking?.()}
                className="quick-booking-card group w-full p-1.5 rounded-[1.5rem] bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-[#050505] border border-white/[0.02] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-500">
                      <HandHeart className="w-5 h-5 text-white/70 group-hover:text-black transition-colors" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-heading font-bold text-base text-[#FDFBF7]">Book a Service</h4>
                      <p className="text-[11px] text-[#A39A8D]">Darshan, Pooja & Homam</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white transition-colors duration-500">
                    <ArrowUpRight className="w-4 h-4 text-white group-hover:text-black" />
                  </div>
                </div>
              </button>

              <button
                onClick={() => onOpenDonate?.()}
                className="quick-booking-card group w-full p-1.5 rounded-[1.5rem] bg-gradient-to-r from-[#D4AF37] to-[#F6C453] border border-[#D4AF37]/50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:-translate-y-1 active:scale-[0.98] mt-4"
              >
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-transparent p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#050505]/10 border border-[#050505]/20 flex items-center justify-center">
                      <Coins className="w-5 h-5 text-[#050505]" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-heading font-bold text-base text-[#050505]">Donate E-Undiyal</h4>
                      <p className="text-[11px] font-bold text-[#050505]/70 uppercase tracking-widest">80G Tax Exempt</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#050505] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                </div>
              </button>
            </div>

            {/* Secure Assurance */}
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-[11px] text-[#A39A8D] leading-relaxed">
              <Lock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                All transactions are encrypted and processed via official Devasthanam Razorpay gateway. Slots held for 15 mins during checkout.
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
