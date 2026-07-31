"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/lib/auth-store";
import { Facebook, Youtube, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

interface PortalFooterProps {
  onOpenBooking?: (serviceId?: string) => void;
  onOpenDonate?: () => void;
}

export default function PortalFooter({ onOpenBooking, onOpenDonate }: PortalFooterProps) {
  const { hasAdminAccess } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer id="contact" className="w-full bg-[#050505] text-[#FDFBF7] relative overflow-hidden border-t border-white/5">
      
      {/* Top Decorative Border */}
      <div className="bg-gradient-to-r from-[#050505] via-[#D4AF37]/10 to-[#050505] py-3 px-4 text-center border-b border-[#D4AF37]/20 text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase">
        <span>ॐ ஸ்ரீ மணகுள விநாயகனே சரணம் · OM SRI MANAKULA VINAYAGAYA NAMAHA</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 relative z-10">
        
        {/* Col 1: Temple Branding */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              <span className="text-2xl text-[#D4AF37] font-serif font-bold">ॐ</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-[#FDFBF7] leading-tight">
                Sri Manakula Vinayagar
              </h3>
              <p className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-[0.2em] mt-1">
                Devasthanam · Puducherry
              </p>
            </div>
          </div>

          <p className="text-xs text-[#A39A8D] leading-relaxed">
            One of the most ancient and sacred Hindu shrines in Southern India, dedicated to Lord Ganesha. Offering divine blessings to millions of pilgrims worldwide.
          </p>

          <div className="flex items-center gap-4 text-lg pt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-white/70 flex items-center justify-center transition-all duration-300" aria-label="Facebook"><Facebook className="w-4 h-4" /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-white/70 flex items-center justify-center transition-all duration-300" aria-label="YouTube"><Youtube className="w-4 h-4" /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-white/70 flex items-center justify-center transition-all duration-300" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-white/70 flex items-center justify-center transition-all duration-300" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Col 2: Pilgrim Services */}
        <div className="space-y-6">
          <h4 className="font-heading font-bold text-lg text-[#FDFBF7] uppercase tracking-wider">
            Pilgrim Services
          </h4>
          <ul className="space-y-4 text-xs font-medium text-[#A39A8D]">
            <li>
              <button onClick={() => onOpenBooking?.("moolavar_abishegam")} className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Moolavar Abishegam Pooja
              </button>
            </li>
            <li>
              <button onClick={() => onOpenBooking?.("ganapathy_homam")} className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Ganapathy Homam Booking
              </button>
            </li>
            <li>
              <button onClick={() => onOpenBooking?.("sandhana_kaapu")} className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Sandhana Kaapu Alankaram
              </button>
            </li>
            <li>
              <button onClick={() => onOpenDonate?.()} className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> E-Undiyal Online Donation
              </button>
            </li>
            <li>
              <a href="#timings" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Daily Aarti Schedule
              </a>
            </li>
            <li>
              <a href="#info" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Pilgrim Guest House
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Important Links & Legal */}
        <div className="space-y-6">
          <h4 className="font-heading font-bold text-lg text-[#FDFBF7] uppercase tracking-wider">
            Important Links
          </h4>
          <ul className="space-y-4 text-xs font-medium text-[#A39A8D]">
            <li>
              <a href="#faq" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Pilgrim FAQ & Guidelines
              </a>
            </li>
            <li>
              <a href="#my-bookings" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> My Bookings & Receipts
              </a>
            </li>
            <li>
              <a href="#info" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Sanctum Dress Code Policy
              </a>
            </li>
            <li>
              <span className="cursor-pointer hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> Privacy Policy & Terms of Use
              </span>
            </li>
            <li>
              <span className="cursor-pointer hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" /> 80G Tax Exemption Details
              </span>
            </li>
            {mounted && hasAdminAccess() && (
              <li className="pt-2">
                <Link href="/admin" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold transition-colors">
                  <span>Admin Portal Access →</span>
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Col 4: Contact & Helpline */}
        <div className="space-y-6">
          <h4 className="font-heading font-bold text-lg text-[#FDFBF7] uppercase tracking-wider">
            Contact Us
          </h4>
          <div className="space-y-4 text-xs text-[#A39A8D]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span className="leading-relaxed">Manakula Vinayagar Koil Street, White Town, Puducherry - 605001.</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="font-mono text-[#FDFBF7]">+91 413 233 6544</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="font-mono text-[#FDFBF7]">support@smvd.in</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Office Hours: 8:00 AM - 8:00 PM</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-widest text-[#A39A8D] uppercase">
          <p>
            © 2026 <strong className="text-white">Sri Manakula Vinayagar Devasthanam</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Terms</span>
            <span className="text-white/20">·</span>
            <span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Privacy</span>
            <span className="text-white/20">·</span>
            <span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Feedback</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
