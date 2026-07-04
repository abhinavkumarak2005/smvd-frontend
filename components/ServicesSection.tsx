"use client";

// ─── Services Section — Horizontal Pan (GSAP ScrollTrigger) ───────────────
// Skill references: design-taste-frontend §5.B HorizontalPan, animation-vocabulary Stagger + Scroll-driven

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: 1,
    name: "Moolavar Abishegam",
    category: "Abhisegam",
    tamil: "மூலவர் அபிஷேகம்",
    description: "Sacred bathing ritual of the presiding deity with milk, curd, honey, and more.",
    session: "Morning",
    maxFamilies: 10,
    personsPerFamily: 3,
    advanceDays: 3,
    icon: "🏺",
    color: "from-gold-primary to-saffron",
  },
  {
    id: 2,
    name: "Ganapathy Homam",
    category: "Homam",
    tamil: "கணபதி ஹோமம்",
    description: "Vedic fire ritual offered to Lord Ganesha for prosperity, removal of obstacles, and blessings.",
    session: "Morning",
    maxPersons: 5,
    advanceDays: 5,
    icon: "🔥",
    color: "from-saffron to-maroon",
  },
  {
    id: 3,
    name: "Moolavar Sandhana Kaapu",
    category: "Kaapu",
    tamil: "மூலவர் சந்தன காப்பு",
    description: "Sacred sandalwood paste applied to the deity, a deeply auspicious offering.",
    session: "Morning",
    maxPersons: 5,
    advanceDays: 3,
    icon: "🪷",
    color: "from-gold-deep to-gold-primary",
  },
  {
    id: 4,
    name: "Moolavar Vennai Kaapu",
    category: "Kaapu",
    tamil: "மூலவர் வெண்ணை காப்பு",
    description: "Butter offering to the deity — a traditional gesture of devotion and coolness.",
    session: "Morning",
    maxPersons: 5,
    advanceDays: 3,
    icon: "🧈",
    color: "from-gold-light to-gold-primary",
  },
  {
    id: 5,
    name: "Kavasam",
    category: "Kavasam",
    tamil: "கவசம்",
    description: "Armour prayers and ceremonial dressing of the deity for all auspicious events.",
    session: "All Day",
    maxPersons: 5,
    advanceDays: 3,
    icon: "🛡️",
    color: "from-maroon to-maroon-deep",
  },
  {
    id: 6,
    name: "Gold Chariot",
    category: "Chariot",
    tamil: "தங்கத் தேர்",
    description: "The magnificent gold-plated chariot procession through the temple streets.",
    session: "Morning / Evening",
    maxPersons: 5,
    advanceDays: 3,
    icon: "✨",
    color: "from-gold-primary to-gold-deep",
  },
  {
    id: 7,
    name: "Silver Chariot",
    category: "Chariot",
    tamil: "வெள்ளித் தேர்",
    description: "The silver chariot procession — a divine spectacle of devotion.",
    session: "Morning / Evening",
    maxPersons: 5,
    advanceDays: 3,
    icon: "🌙",
    color: "from-ivory-dim to-ivory-muted",
  },
  {
    id: 8,
    name: "Urchavar Thirukalyanam",
    category: "Thirukalyanam",
    tamil: "உற்சவர் திருக்கல்யாணம்",
    description: "The celestial wedding ceremony of the processional deity — a grand and auspicious event.",
    session: "Morning",
    maxPersons: 5,
    advanceDays: 3,
    icon: "💍",
    color: "from-gold-primary to-maroon",
  },
  {
    id: 9,
    name: "Annadhanam Prasadha Thonnai",
    category: "Annadhanam",
    tamil: "அன்னதானம் பிரசாத தொன்னை",
    description: "Sponsor holy leaf-cup food offerings distributed to devotees as divine prasadham.",
    session: "Session 1 / 2 / 3",
    maxPersons: 5,
    advanceDays: 3,
    icon: "🍃",
    color: "from-maroon to-saffron",
  },
  {
    id: 10,
    name: "Annadhanam Meals",
    category: "Annadhanam",
    tamil: "அன்னதான சாப்பாடு",
    description: "Sponsor a complete sacred meal served to devotees at the temple.",
    session: "Single Session",
    maxPersons: 1,
    advanceDays: 3,
    icon: "🌾",
    color: "from-saffron to-gold-primary",
  },
];

export default function ServicesSection() {
  const wrapRef  = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap  = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const ctx = gsap.context(() => {
      const distance = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      // Stagger reveal cards as they come into horizontal view
      const cards = gsap.utils.toArray<HTMLElement>(".service-card");
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.04,
            scrollTrigger: {
              trigger: wrap,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} id="services" className="relative overflow-hidden">
      {/* Section header — shown before horizontal pan begins */}
      <div className="absolute top-8 left-[var(--gutter)] z-10 pointer-events-none">
        <p className="font-mono text-[10px] text-gold-primary uppercase tracking-[0.2em] mb-2 opacity-70">
          Sacred Services
        </p>
        <h2 className="font-heading text-display-md text-ivory">
          Book a service
        </h2>
        <p className="font-body text-sm text-ivory-dim mt-1">
          Scroll to explore all 10 temple services →
        </p>
      </div>

      <div ref={trackRef} className="flex h-[100dvh] items-end pb-12 pt-28" style={{ width: `${SERVICES.length * 340 + 200}px` }}>
        {/* Left padding */}
        <div className="w-[var(--gutter)] shrink-0" />

        {SERVICES.map((svc, i) => (
          <div
            key={svc.id}
            className="service-card relative shrink-0 w-[300px] mr-4 glass rounded-card p-6 flex flex-col gap-4 group cursor-pointer
              transition-all duration-300 hover:shadow-card-hover hover:border-gold-primary/25
              hover:-translate-y-2"
            style={{ opacity: 0 }}
          >
            {/* Index */}
            <span className="font-mono text-[10px] text-gold-dim tracking-widest uppercase">
              {String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
            </span>

            {/* Category badge */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">{svc.icon}</span>
              <span className={`text-xs px-2.5 py-1 rounded-full bg-gradient-to-r ${svc.color} text-bg-deep font-semibold uppercase tracking-wide`}>
                {svc.category}
              </span>
            </div>

            {/* Name */}
            <div>
              <h3 className="font-heading text-xl text-ivory font-semibold leading-snug group-hover:text-gold-light transition-colors duration-300">
                {svc.name}
              </h3>
              <p className="font-heading italic text-sm text-gold-primary opacity-70 mt-0.5">
                {svc.tamil}
              </p>
            </div>

            {/* Description */}
            <p className="font-body text-sm text-ivory-muted leading-relaxed flex-1">
              {svc.description}
            </p>

            {/* Meta */}
            <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
              <div className="flex justify-between text-xs">
                <span className="text-ivory-dim font-mono uppercase tracking-wide">Session</span>
                <span className="text-ivory font-medium">{svc.session}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ivory-dim font-mono uppercase tracking-wide">Advance</span>
                <span className="text-ivory font-medium">{svc.advanceDays} days</span>
              </div>
              {svc.maxPersons && (
                <div className="flex justify-between text-xs">
                  <span className="text-ivory-dim font-mono uppercase tracking-wide">Max persons</span>
                  <span className="text-ivory font-medium">{svc.maxPersons}</span>
                </div>
              )}
              {svc.maxFamilies && (
                <div className="flex justify-between text-xs">
                  <span className="text-ivory-dim font-mono uppercase tracking-wide">Max families</span>
                  <span className="text-ivory font-medium">{svc.maxFamilies} × {svc.personsPerFamily} persons</span>
                </div>
              )}
            </div>

            {/* CTA */}
            <a
              href="#booking"
              className="btn-primary w-full text-center text-sm py-2.5 mt-1 pointer-events-auto"
            >
              Book This Service
            </a>
          </div>
        ))}

        {/* Right padding */}
        <div className="w-24 shrink-0" />
      </div>
    </section>
  );
}
