"use client";

import { useState, useEffect, useRef } from "react";
import { api } from "@/lib/api";
import { 
  Flower2, Flame, Sparkles, Shield, Crown, 
  Heart, UtensilsCrossed, Utensils, Coins, Building, 
  ScrollText, HandHeart, Image as ImageIcon, Landmark, 
  Info, PhoneCall, ArrowUpRight, Users
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ServiceResponse {
  id: string;
  name: string;
  name_tamil?: string | null;
  category?: string | null;
  description?: string | null;
  price_paise: number;
  max_persons: number;
  advance_booking_days: number;
  session: string;
  is_active: boolean;
  image_url?: string | null;
}

interface PilgrimServicesGridProps {
  onOpenBooking?: (serviceId?: string, serviceName?: string) => void;
  onOpenDonate?: () => void;
}

interface ServiceCardItem {
  id: string;
  name: string;
  name_tamil: string;
  icon: React.ReactNode;
  category: string;
  price?: string;
  actionType: "booking" | "donate" | "scroll";
  target?: string;
  bentoClass?: string;
}

const DEFAULT_PILGRIM_SERVICES: ServiceCardItem[] = [
  { id: "moolavar_abishegam", name: "Moolavar Abishegam", name_tamil: "மூலவர் அபிஷேகம்", icon: <Flower2 className="w-8 h-8 md:w-10 md:h-10 text-[#D4AF37]" />, category: "Abhisegam", price: "₹2,500", actionType: "booking", bentoClass: "md:col-span-2 md:row-span-1" },
  { id: "gold_chariot", name: "Gold Chariot Seva", name_tamil: "தங்கத் தேர்", icon: <Crown fill="currentColor" className="w-8 h-8 md:w-10 md:h-10 text-[#D4AF37]" />, category: "Chariot", price: "₹10,000", actionType: "booking", bentoClass: "md:col-span-2 md:row-span-1" },
  { id: "annadhanam_meals", name: "Annadhanam", name_tamil: "அன்னதானம் உணவு", icon: <Utensils className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Annadhanam", price: "₹5,001", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  
  { id: "e_undiyal", name: "E-Undiyal Donation", name_tamil: "மின்-உண்டியல் காணிக்கை", icon: <Coins className="w-8 h-8 md:w-10 md:h-10 text-[#D4AF37]" />, category: "Offering", price: "Any Amount", actionType: "donate", bentoClass: "md:col-span-2 md:row-span-1" },
  { id: "thirukalyanam", name: "Urchavar Thirukalyanam", name_tamil: "உற்சவர் திருக்கல்யாணம்", icon: <Users className="w-8 h-8 md:w-10 md:h-10 text-[#D4AF37]" />, category: "Thirukalyanam", price: "₹7,500", actionType: "booking", bentoClass: "md:col-span-2 md:row-span-1" },
  { id: "ganapathy_homam", name: "Ganapathy Homam", name_tamil: "கணபதி ஹோமம்", icon: <Flame className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Homam", price: "₹5,000", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  
  { id: "sandhana_kaapu", name: "Sandhana Kaapu", name_tamil: "சந்தன காப்பு", icon: <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Alankaram", price: "₹1,500", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "kavasam", name: "Moolavar Kavasam", name_tamil: "மூலவர் கவசம்", icon: <Shield className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Seva", price: "₹3,000", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "accommodation", name: "Accommodation", name_tamil: "பக்தர்கள் தங்கும் விடுதி", icon: <Building className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Facilities", actionType: "scroll", target: "#info", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "virtual_gallery", name: "Virtual Gallery", name_tamil: "புகைப்படங்கள் & பாடல்கள்", icon: <ImageIcon className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Media", actionType: "scroll", target: "#gallery", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "vennai_kaapu", name: "Vennai Kaapu", name_tamil: "வெண்ணெய் காப்பு", icon: <Flower2 className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Alankaram", price: "₹1,200", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  
  { id: "silver_chariot", name: "Silver Chariot", name_tamil: "வெள்ளித் தேர்", icon: <Crown className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Chariot", price: "₹5,000", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "annadhanam_thonnai", name: "Annadhanam Thonnai", name_tamil: "அன்னதானம் தொன்னை", icon: <UtensilsCrossed className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Annadhanam", price: "₹1,100", actionType: "booking", bentoClass: "md:col-span-1 md:row-span-1" },
  { id: "tax_cert", name: "80G Certificates", name_tamil: "80G வரி சான்றிதழ்", icon: <ScrollText className="w-6 h-6 md:w-8 md:h-8 text-[#D4AF37]" />, category: "Services", actionType: "scroll", target: "#my-bookings", bentoClass: "md:col-span-1 md:row-span-1" },
];

export default function PilgrimServicesGrid({ onOpenBooking, onOpenDonate }: PilgrimServicesGridProps) {
  const [services, setServices] = useState<ServiceCardItem[]>(DEFAULT_PILGRIM_SERVICES);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    api.get<ServiceResponse[]>("/services")
      .then((liveData) => {
        if (liveData && Array.isArray(liveData) && liveData.length > 0) {
          setServices((prev) =>
            prev.map((item) => {
              const match = liveData.find(
                (l) => l.name.toLowerCase().includes(item.id.toLowerCase()) || l.id === item.id
              );
              if (match) {
                return {
                  ...item,
                  id: match.id,
                  name: match.name,
                  name_tamil: match.name_tamil || item.name_tamil,
                  price: `₹${(match.price_paise / 100).toLocaleString("en-IN")}`,
                };
              }
              return item;
            })
          );
        }
      })
      .catch((err) => {
        console.warn("Could not fetch live services", err);
      });
  }, []);

  // GSAP Scroll Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header fade in
      gsap.fromTo(".services-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
        }}
      );

      // 2. Bento Grid Cards Staggered Reveal
      gsap.fromTo(".bento-card",
        { opacity: 0, y: 40, scale: 0.98 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          stagger: 0.05, 
          duration: 0.8, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid",
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (item: ServiceCardItem) => {
    if (item.actionType === "booking") {
      onOpenBooking?.(item.id, item.name);
    } else if (item.actionType === "donate") {
      onOpenDonate?.();
    } else if (item.actionType === "scroll" && item.target) {
      document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} id="services" className="w-full py-12 md:py-16 px-4 md:px-8 bg-[#FDFBF7] text-[#0A0806] relative min-h-screen flex flex-col justify-center">
      
      {/* Editorial Luxury Grain Overlay */}
      <div className="absolute inset-0 bg-[#8A1F11] opacity-[0.015] pointer-events-none mix-blend-multiply" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} />

      <div className="max-w-7xl mx-auto space-y-8 relative z-10 w-full">
        
        {/* Section Title Header */}
        <div className="services-header max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/5 border border-black/10 text-[#5A1209] text-[9px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-4">
            <Sparkles className="w-3 h-3 text-[#8A1F11]" />
            <span>Sacred Offerings</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#050505] leading-[1.1] tracking-tight">
            Pilgrim Services & Sevas
          </h2>
          <p className="text-sm text-[#6B5811] mt-3 font-medium max-w-xl leading-relaxed">
            Select any sacred service below to initiate advance booking or online donation. Your contribution supports the daily welfare of the Devasthanam.
          </p>
        </div>

        {/* ── Asymmetrical Bento Grid (Double-Bezel Architecture) ── */}
        {/* We use grid-auto-rows minmax to prevent clipping of text */}
        <div className="bento-grid grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 auto-rows-[minmax(120px,auto)] md:auto-rows-[minmax(130px,auto)]">
          {services.map((item, idx) => {
            const isLarge = item.bentoClass?.includes("row-span-2");
            const isWide = item.bentoClass?.includes("col-span-2");
            
            return (
              <div
                key={item.id || idx}
                onClick={() => handleCardClick(item)}
                className={`bento-card group cursor-pointer w-full h-full ${item.bentoClass || "md:col-span-1 md:row-span-1"} col-span-1 row-span-1`}
              >
                {/* Outer Shell (Doppelrand) */}
                <div className="w-full h-full rounded-[2rem] bg-black/5 p-1.5 border border-black/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-active:scale-[0.98]">
                  
                  {/* Inner Core */}
                  <div className="relative w-full h-full rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,1),_0_4px_20px_rgba(0,0,0,0.03)] border border-black/[0.03] overflow-hidden flex flex-col p-4 transition-colors duration-500 group-hover:bg-[#FFFBF2]">
                    
                    {/* Top Accent Gradient */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className={`flex flex-1 ${isWide && !isLarge ? "flex-row items-center justify-between" : "flex-col justify-between"}`}>
                      
                      {/* Icon */}
                      <div className={`flex-shrink-0 ${isWide ? "mr-4" : "mb-2"} flex items-center justify-center`}>
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#FFF8E7] to-[#FDF3D8] border border-[#D4AF37]/20 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,1)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          {/* Scale down the SVG inside */}
                          <div className="scale-75 md:scale-[0.8]">{item.icon}</div>
                        </div>
                      </div>

                      {/* Text Content */}
                      <div className={`flex flex-col justify-center ${isWide ? "flex-1" : "flex-1"}`}>
                        <h3 className={`font-heading font-bold text-[#050505] leading-tight ${isWide ? "text-base md:text-lg mb-0.5" : "text-sm md:text-base mb-0.5"} group-hover:text-[#8A1F11] transition-colors duration-300`}>
                          {item.name}
                        </h3>
                        <p className={`font-heading text-[#8A7F72] ${isWide ? "text-[11px] md:text-xs" : "text-[10px] md:text-[11px]"}`}>
                          {item.name_tamil}
                        </p>
                      </div>

                      {/* Nested CTA (Button-in-Button Pattern) for large/wide cards */}
                      {isWide && (
                        <div className="flex-shrink-0 ml-3 self-center">
                          <div className="inline-flex items-center gap-2 bg-black/5 pl-3 pr-1 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#050505]">
                            <span>{item.actionType === "booking" ? "Book" : item.actionType === "donate" ? "Donate" : "View"}</span>
                            <div className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-[#8A1F11] group-hover:text-white group-hover:scale-105 group-hover:translate-x-1">
                              <ArrowUpRight className="w-3 h-3" />
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Category Tag (bottom corner for standard cards) */}
                    {!isWide && (
                      <div className="mt-2 pt-2 border-t border-black/5 flex items-center justify-between">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#8A7F72]">{item.category}</span>
                        {/* Cost field removed temporarily */}
                      </div>
                    )}
                    
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
