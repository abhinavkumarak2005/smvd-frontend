"use client";

import { useState } from "react";
import { Flame, Coins, Lock, HandHeart } from "lucide-react";
import PortalHeader from "@/components/portal/PortalHeader";
import HeroUpdatesSection from "@/components/portal/HeroUpdatesSection";
import PilgrimServicesGrid from "@/components/portal/PilgrimServicesGrid";
import QuickBookingTimings from "@/components/portal/QuickBookingTimings";
import TempleInfoSections from "@/components/portal/TempleInfoSections";
import PortalFooter from "@/components/portal/PortalFooter";

// Existing full-featured transaction & history sections preserved 100%
import BookingSection from "@/components/BookingSection";
import DonationSection from "@/components/DonationSection";
import MyBookingsSection from "@/components/MyBookingsSection";

export default function Home() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>();

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    setBookingModalOpen(true);
  };

  const handleOpenDonate = () => {
    setDonateModalOpen(true);
  };

  return (
    <main className="relative bg-[#050505] selection:bg-[#D4AF37]/30 selection:text-[#F8F6F1] font-body text-[#F8F6F1] min-h-screen flex flex-col justify-between">
      
      {/* Global Background Image with Parallax & Dark OLED Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/bg-temple.jpg')" }}
      />
      {/* Heavy OLED Gradient Overlay to ensure text readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#050505]/95 via-[#050505]/80 to-[#050505] pointer-events-none" />

      <div className="relative z-10 flex flex-col min-h-screen w-full">
        {/* ── 1. Top Header & Sticky Navigation Bar ── */}
        <PortalHeader onOpenBooking={handleOpenBooking} onOpenDonate={handleOpenDonate} />

      {/* ── 2. Hero Rotating Carousel & Live Updates Notice Board ── */}
      <HeroUpdatesSection onOpenBooking={handleOpenBooking} onOpenDonate={handleOpenDonate} />

      {/* ── 3. TTD-Inspired Pilgrim Services Grid (16 Icon Cards) ── */}
      <PilgrimServicesGrid onOpenBooking={handleOpenBooking} onOpenDonate={handleOpenDonate} />

      {/* ── 4. Quick Devotional Actions & Daily Schedule Timeline ── */}
      <QuickBookingTimings onOpenBooking={handleOpenBooking} onOpenDonate={handleOpenDonate} />

      {/* ── 5. Upcoming Festivals, Visitor Guidelines, Gallery & FAQ Accordion ── */}
      <TempleInfoSections onOpenBooking={handleOpenBooking} />

      {/* ── 6. Preserved My Bookings & Receipt Download Section ── */}
      <section id="my-bookings" className="py-16 bg-[#1A1410] border-t-2 border-[#D4AF37]/40 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D4AF37] uppercase block mb-1">
              DEVOTEE ACCOUNT & RECEIPTS
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#F8F6F1]">
              My Bookings & History
            </h2>
            <p className="text-xs md:text-sm text-[#C8BFB0] mt-1">
              View your confirmed darshan reservations, download 80G tax certificates, and display digital QR codes at the temple entrance.
            </p>
          </div>
          
          <div className="pt-2">
            <MyBookingsSection />
          </div>
        </div>
      </section>

      {/* ── 7. Comprehensive Portal Footer ── */}
      <PortalFooter onOpenBooking={handleOpenBooking} onOpenDonate={handleOpenDonate} />

      {/* ── 8. Interactive Booking Flow Modal (Preserves 100% existing logic & API) ── */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 md:p-6 overflow-y-auto">
          <div className="bg-[#100D0A] rounded-3xl max-w-4xl w-full border-2 border-[#D4AF37] shadow-2xl relative my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="bg-[#050505]/95 text-[#F8F6F1] px-6 py-5 flex items-center justify-between border-b border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                  <Flame className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-[#FDFBF7]">
                    Sacred Service Booking
                  </h3>
                  <p className="text-[11px] text-[#A39A8D] font-mono tracking-wide mt-1">
                    Sri Manakula Vinayagar Devasthanam
                  </p>
                </div>
              </div>
              <button
                onClick={() => setBookingModalOpen(false)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all border border-transparent hover:border-white/10 active:scale-95"
                aria-label="Close Booking Modal"
              >
                ✕
              </button>
            </div>

            {/* Preserved Booking Form Component */}
            <div className="p-4 md:p-8">
              <BookingSection />
            </div>

            {/* Modal Footer */}
            <div className="bg-[#1A1410] px-6 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#C8BFB0]">
              <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-[#D4AF37]" /> 100% Secure Transaction via Devasthanam Gateway</span>
              <button
                onClick={() => setBookingModalOpen(false)}
                className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 9. E-Undiyal Digital Donation Modal (Preserves 100% existing logic & API) ── */}
      {donateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 md:p-6 overflow-y-auto">
          <div className="bg-[#100D0A] rounded-3xl max-w-4xl w-full border-2 border-[#D4AF37] shadow-2xl relative my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="bg-[#050505]/95 text-[#F8F6F1] px-6 py-5 flex items-center justify-between border-b border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                  <Coins className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-[#FDFBF7]">
                    Digital Undiyal (மின்-உண்டியல்)
                  </h3>
                  <p className="text-[11px] text-[#A39A8D] font-mono tracking-wide mt-1">
                    Section 80G Exempt · Instant Receipt
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDonateModalOpen(false)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all border border-transparent hover:border-white/10 active:scale-95"
                aria-label="Close Donation Modal"
              >
                ✕
              </button>
            </div>

            {/* Preserved Donation Form Component */}
            <div className="p-4 md:p-8">
              <DonationSection />
            </div>

            {/* Modal Footer */}
            <div className="bg-[#1A1410] px-6 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#C8BFB0]">
              <span className="flex items-center gap-1.5"><HandHeart className="w-3.5 h-3.5 text-[#D4AF37]" /> Your contribution supports daily Annadanam & temple welfare</span>
              <button
                onClick={() => setDonateModalOpen(false)}
                className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      </div>
    </main>
  );
}
