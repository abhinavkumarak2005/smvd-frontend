"use client";

import { useState, useEffect, useRef } from "react";
import { api } from "@/lib/api";
import { Sparkles, HandHeart, Coins, Clock, ArrowUpRight, Circle, Headset, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface NoticeResponse {
  id: string;
  title: string;
  title_tamil?: string | null;
  body: string;
  body_tamil?: string | null;
  category?: string | null;
  status: string;
  priority: number;
  published_at?: string | null;
}

interface HeroUpdatesSectionProps {
  onOpenBooking?: (serviceId?: string) => void;
  onOpenDonate?: () => void;
}

const DEFAULT_SLIDES = [
  {
    title: "Divine Presence, Digitally Accessed.",
    subtitle: "Experience the eternal grace of Sri Manakula Vinayagar. Advance booking is strictly required for Moolavar Abishegam.",
    ctaLabel: "Book Darshan",
    ctaIcon: <HandHeart className="w-4 h-4" />,
    action: "booking",
    tag: "SACRED SERVICE",
  }
];

const FALLBACK_UPDATES: NoticeResponse[] = [
  {
    id: "f1",
    title: "Online Pooja booking for August & September is now available online.",
    body: "Devotees can book Moolavar Abishegam and Ganapathy Homam up to 30 days in advance. Advance booking required.",
    priority: 3,
    status: "active",
    category: "announcement",
  },
  {
    id: "f2",
    title: "E-Undiyal digital donations are now live with Section 80G tax benefits.",
    body: "Receive official PDF receipts immediately to your email upon successful donation through Razorpay gateway.",
    priority: 2,
    status: "active",
    category: "announcement",
  },
  {
    id: "f3",
    title: "Temple Dress Code Guidelines & Darshan Instructions.",
    body: "All pilgrims are requested to wear traditional Indian attire (Dhoti / Saree / Kurta). Western wear like shorts or ripped jeans are strictly prohibited inside the sanctum.",
    priority: 2,
    status: "active",
    category: "general",
  },
];

export default function HeroUpdatesSection({ onOpenBooking, onOpenDonate }: HeroUpdatesSectionProps) {
  const [notices, setNotices] = useState<NoticeResponse[]>(FALLBACK_UPDATES);
  const [selectedNotice, setSelectedNotice] = useState<NoticeResponse | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    api.get<NoticeResponse[]>("/notices")
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setNotices(data);
        }
      })
      .catch((err) => {
        console.warn("Could not fetch live notices, using default announcements:", err);
      });
  }, []);

  // GSAP Entry Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text elements fade and slide up
      gsap.fromTo(".hero-text",
        { y: 40, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.15, duration: 1.2, ease: "power3.out" }
      );
      
      // 2. The Notice Board (Glass Card) Reveal
      gsap.fromTo(".hero-board",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.3 }
      );

      // 3. Staggered reveal of individual notices
      gsap.fromTo(".notice-item",
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: "power2.out", delay: 0.8 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const slide = DEFAULT_SLIDES[0];

  return (
    <section ref={sectionRef} id="home" className="w-full py-24 md:py-32 px-4 md:px-8 bg-[#050505] bg-cover bg-center bg-no-repeat relative overflow-hidden min-h-[100dvh] flex items-center" style={{ backgroundImage: "url('/bg-landing.jpg')" }}>
      
      {/* Background Dark Overlay for text legibility */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/70 to-[#050505]/40 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />

      {/* Editorial Luxury Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#D4AF37]/5 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#8A1F11]/10 via-transparent to-transparent opacity-50 blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        
        {/* ── Left: Editorial Typography (w-1/2) ── */}
        <div className="w-full lg:w-[55%] flex flex-col items-start pt-12 md:pt-0">
          
          <div className="hero-text inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-8 backdrop-blur-sm shadow-xl">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{slide.tag}</span>
          </div>

          <h1 className="hero-text font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] text-[#FDFBF7] font-bold leading-[1.05] tracking-tight drop-shadow-2xl mb-6">
            Sri Manakula<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F6C453] filter drop-shadow-[0_0_25px_rgba(212,175,55,0.2)]">
              Vinayagar
            </span>
          </h1>

          <p className="hero-text font-body text-base md:text-lg text-[#A39A8D] leading-relaxed max-w-lg mb-12">
            {slide.subtitle}
          </p>

          {/* Magnetic Hover CTA: Button-in-Button */}
          <div className="hero-text flex flex-wrap items-center gap-6">
            <button
              onClick={() => onOpenBooking?.()}
              className="group relative flex items-center gap-4 bg-gradient-to-r from-[#D4AF37] to-[#F6C453] text-[#050505] pl-6 pr-2 py-2 rounded-full font-bold text-sm tracking-wide uppercase transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] active:scale-[0.98]"
            >
              <span>{slide.ctaLabel}</span>
              {/* Nested Inner Button */}
              <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:translate-x-1">
                <ArrowUpRight className="w-5 h-5 text-[#050505]" />
              </div>
            </button>
            
            <button
              onClick={() => onOpenDonate?.()}
              className="group flex items-center gap-2 text-[#D4AF37] text-sm font-bold uppercase tracking-wider transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-white"
            >
              <Coins className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-1" />
              <span className="border-b border-[#D4AF37]/30 pb-0.5 group-hover:border-white transition-colors">Digital Undiyal</span>
            </button>
          </div>
        </div>

        {/* ── Right: The Notice Board / Double-Bezel Glass Card (w-1/2) ── */}
        <div className="w-full lg:w-[45%]">
          {/* Outer Shell (Doppelrand) */}
          <div className="hero-board p-2 rounded-[2.5rem] bg-white/5 border border-white/10 shadow-2xl backdrop-blur-3xl w-full max-w-md ml-auto">
            {/* Inner Core */}
            <div className="rounded-[calc(2.5rem-0.5rem)] bg-[#050505]/60 border border-[#D4AF37]/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col h-full min-h-[420px]">
              
              <div className="bg-gradient-to-r from-[#8A1F11]/80 to-[#5A1209]/80 px-6 py-4 flex items-center justify-between border-b border-[#D4AF37]/20 backdrop-blur-md">
                <div className="flex items-center gap-2 font-heading text-lg font-bold text-white">
                  <Circle fill="currentColor" className="text-[#D4AF37] animate-pulse w-2 h-2" />
                  <span>Live Updates</span>
                </div>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                {notices.map((notice, idx) => {
                  const isHighPriority = notice.priority >= 2;
                  return (
                    <div key={notice.id || idx} className="notice-item relative pl-4 border-l border-white/10">
                      <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-[#D4AF37] ring-4 ring-[#050505]" />
                      <div className="flex items-start gap-2 mb-1.5">
                        <span className={`px-2 py-0.5 rounded-sm text-[9px] font-bold font-mono tracking-widest mt-0.5 uppercase ${
                          isHighPriority ? "bg-[#D4AF37] text-black" : "bg-white/10 text-white/80"
                        }`}>
                          {isHighPriority ? "Alert" : "Notice"}
                        </span>
                        <h3 className="font-semibold text-sm md:text-base text-white leading-tight font-heading">
                          {notice.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#A39A8D] line-clamp-2 leading-relaxed">
                        {notice.body}
                      </p>
                      <button
                        onClick={() => setSelectedNotice(notice)}
                        className="mt-2 text-[10px] font-bold font-mono text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1 uppercase tracking-wider"
                      >
                        Read More <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Notice Footer */}
              <div className="bg-white/[0.03] px-6 py-3 border-t border-white/5 text-center mt-auto backdrop-blur-md">
                <p className="text-[10px] text-white/50 font-medium font-mono uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Headset className="w-3 h-3" /> Helpdesk: +91 413 233 6544
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Notice Detail Modal (Ethereal Glass) */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/80 backdrop-blur-xl p-4">
          <div className="bg-[#101010] text-[#FDFBF7] rounded-[2rem] max-w-lg w-full p-2 border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <div className="rounded-[calc(2rem-0.5rem)] bg-[#0A0A0A] border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] p-6 md:p-8 space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="px-3 py-1 bg-[#8A1F11]/20 text-[#D4AF37] text-[10px] font-mono tracking-widest font-bold rounded-full uppercase border border-[#D4AF37]/20">
                  Temple Notice
                </span>
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-300 active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-white leading-tight">
                  {selectedNotice.title}
                </h3>
                {selectedNotice.title_tamil && (
                  <p className="font-heading text-lg text-[#D4AF37] mt-2">{selectedNotice.title_tamil}</p>
                )}
              </div>

              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-sm text-[#A39A8D] leading-relaxed space-y-3 shadow-inner">
                <p>{selectedNotice.body}</p>
                {selectedNotice.body_tamil && <p className="pt-3 border-t border-white/10 text-white/90">{selectedNotice.body_tamil}</p>}
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
