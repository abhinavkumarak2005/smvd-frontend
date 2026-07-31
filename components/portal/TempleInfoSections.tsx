"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, Calendar, BookOpen, ImageIcon, MessageCircle, ChevronDown, ArrowRight, HandHeart, MapPin, Shirt, CarFront, Gift } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TempleInfoSectionsProps {
  onOpenBooking?: (serviceId?: string, serviceName?: string) => void;
}

const FESTIVALS = [
  {
    id: "chaturthi",
    name: "Vinayagar Chaturthi Brahmotsavam",
    tamil: "விநாயகர் சதுர்த்தி பிரம்மோற்சவம்",
    date: "August / September Annual",
    desc: "Our temple's grandest 18-day festival featuring daily Swamy alankaram, street processions in Thanga Ther (Gold Chariot), and sacred Laksharchana.",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Festival_Urchavar.jpg",
    highlight: "18-Day Grand Festival",
  },
  {
    id: "karthigai",
    name: "Karthigai Deepam Grand Lighting",
    tamil: "கார்த்திகை தீபத் திருவிழா",
    date: "November / December",
    desc: "Thousands of traditional ghee lamps illuminate the entire temple complex and Vimanam, creating a celestial divine atmosphere.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e7/DSC_1218-EFFECTS.jpg",
    highlight: "10,000+ Sacred Lamps",
  },
  {
    id: "new_year",
    name: "Tamil New Year & Vishu Kani",
    tamil: "தமிழ் புத்தாண்டு & விஷு கனி",
    date: "April 14 Annual",
    desc: "Special auspicious dawn darshan with Vishu Kani arrangement of golden fruits, jewels, and fresh paddy to usher in prosperity.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Roof_painting_at_the_entrance_of_Manakula_Vinayagar_Temple.jpg",
    highlight: "Auspicious Dawn Darshan",
  },
  {
    id: "annabhishegam",
    name: "Maha Annabhishegam Seva",
    tamil: "மஹா அன்னாபிஷேகம்",
    date: "Aippasi Pournami (Oct/Nov)",
    desc: "Lord Ganesha is entirely adorned with cooked sacred rice and vegetables, symbolizing universal nourishment and abundance.",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Mmexport1554260825685.jpg",
    highlight: "Universal Nourishment Pooja",
  },
];

const GALLERY_IMAGES = [
  { url: "https://upload.wikimedia.org/wikipedia/commons/3/32/Manakula_vinayagar_temple_north_entrance.JPG", title: "North Entrance Tower", desc: "The magnificent North Entrance Vimanam towering over the French Quarter." },
  { url: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Manakula_Vinayagar_temple_south_entrance.JPG", title: "South Entrance", desc: "Devotees arriving through the ancient South Entrance of the Devasthanam." },
  { url: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Mmexport1554260820925.jpg", title: "Moolavar Idols of Worship", desc: "Sacred vision of Sri Manakula Vinayagar in grand decoration." },
  { url: "https://upload.wikimedia.org/wikipedia/commons/d/db/Pondicherry_Manakula_Vinayagar_Temple_elephant.JPG", title: "Lakshmi Temple Elephant", desc: "Devotees receiving blessings from our beloved temple elephant, Lakshmi." },
  { url: "https://upload.wikimedia.org/wikipedia/commons/d/d4/A_devotee_at_manakula_vinayagar_temple.JPG", title: "Devotee Prayers", desc: "A devotee offering prayers within the serene temple complex." },
  { url: "https://upload.wikimedia.org/wikipedia/commons/6/64/MVtemple.JPG", title: "Interior Corridor", desc: "Historic stone pillars and intricate carvings above the sanctum." },
];

const FAQS = [
  {
    q: "How far in advance can I book online Darshan and Abishegam?",
    a: "Devotees can reserve online slots for Moolavar Abishegam, Ganapathy Homam, and Special Entry Darshan up to 30 days in advance through this portal. Slots are released daily at 10:00 AM.",
  },
  {
    q: "Is my E-Undiyal online donation eligible for Income Tax exemption?",
    a: "Yes. Sri Manakula Vinayagar Devasthanam is a recognized religious trust. All online donations made via our E-Undiyal feature receive an official PDF receipt with Section 80G tax exemption details emailed instantly.",
  },
  {
    q: "What is the mandatory dress code for visiting the sanctum?",
    a: "Devotees must wear clean, traditional Indian attire. Men are requested to wear Dhoti, Pyjama, or formal trousers with Kurta/Shirt. Women should wear Saree, Half-Saree, or Churidar with Dupatta. Western wear like shorts, mini-skirts, and ripped jeans are strictly prohibited.",
  },
  {
    q: "How do I collect sacred Prasadam for online Pooja bookings?",
    a: "Upon successful online booking, you will receive a digital ticket with a secure QR code. Present this QR code at the dedicated Devasthanam Prasadam Counter (near North Gate) after completing your pooja to collect your blessed Ladoo, Modakam, and Vibhuti.",
  },
  {
    q: "Are cameras and mobile phones permitted inside the temple?",
    a: "While mobile phones are allowed inside the general temple corridor on silent mode, photography and videography of the inner Moolavar Sanctum Sanctorum is strictly restricted to preserve spiritual sanctity.",
  },
  {
    q: "Do you offer priority darshan for Senior Citizens and Differently-Abled pilgrims?",
    a: "Yes. A dedicated barrier-free priority queue operates daily from 8:00 AM to 11:30 AM and 4:00 PM to 6:00 PM via the South Gate entrance. Wheelchairs and ramp assistance are available at the shoe deposit desk.",
  },
];

export default function TempleInfoSections({ onOpenBooking }: TempleInfoSectionsProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxImg, setLightboxImg] = useState<{ url: string; title: string; desc: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in section headers
      gsap.utils.toArray(".section-header").forEach((header: any) => {
        gsap.fromTo(header,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: {
              trigger: header,
              start: "top 80%"
          }}
        );
      });

      // Staggered cards (Festivals, Gallery)
      gsap.utils.toArray(".stagger-grid").forEach((grid: any) => {
        gsap.fromTo(grid.children,
          { y: 40, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: {
              trigger: grid,
              start: "top 85%"
          }}
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-transparent text-[#FDFBF7]">
      
      {/* ── 1. Upcoming Festivals Section ── */}
      <section id="festivals" className="py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="section-header text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-6 backdrop-blur-sm shadow-xl">
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Sacred Celebrations</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#FDFBF7] leading-tight tracking-tight">
            Upcoming <span className="text-[#D4AF37]">Grand Festivals</span>
          </h2>
          <p className="text-sm md:text-base text-[#A39A8D] mt-4 leading-relaxed">
            Participate in our annual brahmotsavams and auspicious celebrations. Advance pooja registration is recommended.
          </p>
        </div>

        <div className="stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {FESTIVALS.map((fest) => (
            <div
              key={fest.id}
              className="group relative rounded-[2rem] bg-white/5 p-1.5 border border-white/5 hover:border-white/10 shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="rounded-[calc(2rem-0.375rem)] bg-[#050505]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/[0.03] overflow-hidden flex flex-col h-full">
                {/* Image Banner */}
                <div className="relative h-48 bg-[#000] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                    style={{ backgroundImage: `url(${fest.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                  
                  <span className="absolute top-3 right-3 bg-[#D4AF37] text-black font-mono font-bold text-[9px] uppercase px-3 py-1 rounded-full shadow-lg">
                    {fest.highlight}
                  </span>
                  <p className="absolute bottom-3 left-4 text-xs font-mono font-bold text-[#D4AF37] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {fest.date}
                  </p>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#FDFBF7] group-hover:text-[#D4AF37] transition-colors leading-snug">
                      {fest.name}
                    </h3>
                    <p className="text-xs font-heading font-semibold text-[#8A7F72] mt-1">
                      {fest.tamil}
                    </p>
                    <p className="text-xs text-[#A39A8D] mt-3 leading-relaxed">
                      {fest.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenBooking?.()}
                    className="w-full py-3 bg-white/5 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/30 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 mt-4 uppercase tracking-wider"
                  >
                    <HandHeart className="w-4 h-4" />
                    <span>Register for Pooja</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 2. Temple Information & Visitor Guidelines ── */}
      <section id="info" className="py-24 md:py-32 px-4 md:px-8 border-y border-white/5 relative overflow-hidden">
        {/* Abstract Background Layer */}
        <div className="absolute inset-0 bg-white/[0.01]" />
        
        <div className="section-header max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left: History & Significance (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[#D4AF37] text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-6">
                <BookOpen className="w-3.5 h-3.5" />
                <span>300+ Years Heritage</span>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#FDFBF7] leading-tight">
                About <span className="text-[#D4AF37]">Sri Manakula Vinayagar</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm md:text-base text-[#A39A8D] leading-relaxed">
              <p>
                Situated in the picturesque historic French Quarter (White Town) of Puducherry, Sri Manakula Vinayagar Devasthanam is one of the oldest and most venerated Hindu shrines dedicated to Lord Ganesha.
              </p>
              <p>
                The name <strong className="text-[#D4AF37] font-normal">“Manakula”</strong> derives from the sand pond (<em className="italic">Manal Kulam</em>) that historically bordered the shrine. According to recorded historical records, the temple was in existence even before the French settled in Puducherry in 1666.
              </p>
              <p>
                The presiding deity faces east near the Bay of Bengal and is globally renowned for answering the prayers of millions of devotees, removing life obstacles, and bestowing peace and prosperity.
              </p>
            </div>

            {/* Quick Fact Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <p className="text-[9px] font-mono uppercase text-[#A39A8D] tracking-wider mb-1">Sanctum Vimanam</p>
                <p className="font-heading font-bold text-sm text-[#FDFBF7]">Pure Gold Plated</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <p className="text-[9px] font-mono uppercase text-[#A39A8D] tracking-wider mb-1">Annual Devotees</p>
                <p className="font-heading font-bold text-sm text-[#FDFBF7]">50+ Lakhs</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <p className="text-[9px] font-mono uppercase text-[#A39A8D] tracking-wider mb-1">Inner Well</p>
                <p className="font-heading font-bold text-sm text-[#FDFBF7]">Perennial Holy Water</p>
              </div>
            </div>
          </div>

          {/* Right: Visitor Guidelines Cards (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: <MapPin className="w-6 h-6 text-[#D4AF37]" />, title: "Temple Location", desc: "Manakula Vinayagar Koil St, White Town, Puducherry - 605001. Near Goubert Avenue Beach.", tag: "EASY ACCESS" },
              { icon: <Shirt className="w-6 h-6 text-[#D4AF37]" />, title: "Mandatory Dress Code", desc: "Traditional Indian attire is required. Dhoti/Saree/Kurta. No shorts or western casuals.", tag: "GUIDELINE" },
              { icon: <CarFront className="w-6 h-6 text-[#D4AF37]" />, title: "Parking & Shoe Desk", desc: "Dedicated shoe deposit counter at North Gate. Public parking available along Beach Road.", tag: "FACILITY" },
              { icon: <Gift className="w-6 h-6 text-[#D4AF37]" />, title: "Prasadam & Books", desc: "Official Ladoo, Modakam, and divine literature available daily from 8:00 AM to 8:30 PM.", tag: "PRASADAM" },
            ].map((card, idx) => (
              <div key={idx} className="group rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3 hover:bg-white/10 transition-colors backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded">
                    {card.tag}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#FDFBF7]">
                  {card.title}
                </h3>
                <p className="text-xs text-[#A39A8D] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 3. Temple Gallery Section ── */}
      <section id="gallery" className="py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="section-header text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-6 backdrop-blur-sm">
            <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Divine Archives</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#FDFBF7] leading-tight tracking-tight">
            Sacred <span className="text-[#D4AF37]">Gallery</span>
          </h2>
          <p className="text-sm md:text-base text-[#A39A8D] mt-4">
            A glimpse into the architectural splendor and daily rituals of Sri Manakula Vinayagar Devasthanam.
          </p>
        </div>

        <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxImg(img)}
              className="group relative h-72 rounded-[2rem] overflow-hidden bg-[#000] cursor-pointer border border-white/10 shadow-2xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                style={{ backgroundImage: `url(${img.url})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 inset-x-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-heading font-bold text-xl text-[#D4AF37] leading-snug">
                  {img.title}
                </h3>
                <p className="text-sm text-white/80 mt-2 line-clamp-2">
                  {img.desc}
                </p>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 border border-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm font-bold">
                🔍
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4" onClick={() => setLightboxImg(null)}>
          <div className="max-w-4xl w-full bg-[#101010] rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-96 sm:h-[500px] bg-black">
              <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${lightboxImg.url})` }}
              />
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/70 hover:bg-white text-white hover:text-black font-bold flex items-center justify-center text-lg transition-colors border border-white/10"
              >
                ✕
              </button>
            </div>
            <div className="p-8 bg-[#101010] border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="font-heading text-2xl font-bold text-[#D4AF37]">{lightboxImg.title}</h3>
                <p className="text-sm text-[#A39A8D] mt-2 leading-relaxed">{lightboxImg.desc}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. FAQ Section (Modern Accordion) ── */}
      <section id="faq" className="py-24 md:py-32 px-4 md:px-8 max-w-4xl mx-auto space-y-12">
        <div className="section-header text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold font-mono tracking-[0.2em] uppercase rounded-full mb-6 backdrop-blur-sm">
            <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Frequently Asked</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#FDFBF7] leading-tight">
            Pilgrim <span className="text-[#D4AF37]">Help & Queries</span>
          </h2>
          <p className="text-sm text-[#A39A8D] mt-4">
            Find answers regarding online pooja booking, dress code, timings, and tax certificates.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {FAQS.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen ? "bg-white/10 border-white/20 shadow-lg" : "bg-white/5 border-white/5 hover:border-white/15"
                } border backdrop-blur-md`}
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-lg text-[#FDFBF7]"
                >
                  <span className={isOpen ? "text-[#D4AF37]" : ""}>{faq.q}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-500 ${
                    isOpen ? "bg-[#D4AF37] text-black rotate-180" : "bg-white/5 text-white/70"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                <div 
                  className={`px-5 text-sm text-[#A39A8D] leading-relaxed overflow-hidden transition-all duration-500 ${
                    isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pt-2 border-t border-white/10">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
