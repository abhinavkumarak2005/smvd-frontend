"use client";

// ─── Booking Section ──────────────────────────────────────────────────────────
// Multi-step form: Service → Date → Person Details → Review

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES_LIST = [
  { value: "moolavar_abishegam",   label: "Moolavar Abishegam",          category: "Abhisegam" },
  { value: "ganapathy_homam",       label: "Ganapathy Homam",              category: "Homam" },
  { value: "sandhana_kaapu",        label: "Moolavar Sandhana Kaapu",     category: "Kaapu" },
  { value: "vennai_kaapu",          label: "Moolavar Vennai Kaapu",       category: "Kaapu" },
  { value: "kavasam",               label: "Kavasam",                      category: "Kavasam" },
  { value: "gold_chariot",          label: "Gold Chariot",                 category: "Chariot" },
  { value: "silver_chariot",        label: "Silver Chariot",               category: "Chariot" },
  { value: "thirukalyanam",         label: "Urchavar Thirukalyanam",       category: "Thirukalyanam" },
  { value: "annadhanam_thonnai",    label: "Annadhanam Prasadha Thonnai", category: "Annadhanam" },
  { value: "annadhanam_meals",      label: "Annadhanam Meals",             category: "Annadhanam" },
];

const STEPS = ["Service", "Date & Time", "Devotee Details", "Review"];

type Person = { name: string; star: string; gothram: string };

interface BookingState {
  service:    string;
  date:       string;
  session:    string;
  numPersons: number;
  persons:    Person[];
}

const DEFAULT_PERSON: Person = { name: "", star: "", gothram: "" };

export default function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingState>({
    service:    "",
    date:       "",
    session:    "morning",
    numPersons: 1,
    persons:    [{ ...DEFAULT_PERSON }],
  });

  // GSAP reveal on scroll
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal-item");
    if (!els) return;
    gsap.fromTo(els,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        stagger: 0.08,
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

  const updatePerson = (index: number, field: keyof Person, value: string) => {
    const updated = [...form.persons];
    updated[index] = { ...updated[index], [field]: value };
    setForm({ ...form, persons: updated });
  };

  const setNumPersons = (n: number) => {
    const clamped = Math.max(1, Math.min(5, n));
    const persons = Array.from({ length: clamped }, (_, i) => form.persons[i] || { ...DEFAULT_PERSON });
    setForm({ ...form, numPersons: clamped, persons });
  };

  const getTodayPlus = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  };

  const selectedService = SERVICES_LIST.find(s => s.value === form.service);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      <div className="relative glass rounded-3xl p-5 md:p-8 shadow-card-elevated border border-white/10 bg-[#1A1410]/80 backdrop-blur-xl">
        
        {/* Step indicator */}
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2 custom-scrollbar">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center shrink-0">
              <button
                onClick={() => i < step + 1 && setStep(i)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 ${
                  i === step
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-[#100D0A] shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                    : i < step
                    ? "text-[#D4AF37] cursor-pointer hover:bg-white/5"
                    : "text-white/30 cursor-default"
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] border ${
                  i === step ? "border-[#100D0A] bg-[#100D0A] text-[#D4AF37]" :
                  i < step   ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]" :
                               "border-white/20 text-white/30"
                }`}>
                  {i < step ? "✓" : i + 1}
                </span>
                <span className="uppercase tracking-wider">{label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={`w-8 md:w-16 h-[2px] mx-2 transition-colors duration-300 ${i < step ? "bg-[#D4AF37]/50" : "bg-white/5"}`} />
              )}
            </div>
          ))}
        </div>

        {/* ── Step 0: Choose Service ── */}
        {step === 0 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SERVICES_LIST.map((svc) => (
                <button
                  key={svc.value}
                  onClick={() => {
                    setForm({ ...form, service: svc.value });
                    setTimeout(() => setStep(1), 300); // Auto-advance for better UX
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 group ${
                    form.service === svc.value
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.15)] scale-[1.02]"
                      : "border-white/10 bg-black/20 hover:border-[#D4AF37]/50 hover:bg-white/5"
                  }`}
                >
                  <span className={`block font-semibold text-sm transition-colors ${
                    form.service === svc.value ? "text-[#D4AF37]" : "text-ivory group-hover:text-[#D4AF37]"
                  }`}>{svc.label}</span>
                  <span className={`inline-block mt-2 text-[9px] px-2 py-0.5 rounded-full font-mono uppercase tracking-widest ${
                    form.service === svc.value ? "bg-[#D4AF37] text-black font-bold" : "bg-white/10 text-ivory-dim"
                  }`}>
                    {svc.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 1: Date & Session ── */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300 max-w-xl mx-auto">
            {selectedService && (
              <div className="flex items-center gap-3 p-3 bg-black/30 rounded-xl border border-white/5 text-center justify-center">
                <span className="text-[#D4AF37] text-sm font-semibold">{selectedService.label}</span>
              </div>
            )}
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                  Preferred Date
                  <span className="ml-2 font-mono text-[9px] text-white/40 normal-case tracking-normal">(min. {form.service === "ganapathy_homam" ? 5 : 3} days advance)</span>
                </label>
                <input
                  type="date"
                  min={getTodayPlus(form.service === "ganapathy_homam" ? 5 : 3)}
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-ivory focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">Session</label>
                <div className="grid grid-cols-3 gap-3">
                  {["morning", "evening", "all_day"].map(s => (
                    <button
                      key={s}
                      onClick={() => setForm({ ...form, session: s })}
                      className={`py-3 rounded-xl text-xs font-semibold capitalize transition-all duration-300 border ${
                        form.session === s
                          ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                          : "border-white/10 bg-black/20 text-ivory-dim hover:border-white/30"
                      }`}
                    >
                      {s.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-between pt-4">
              <button onClick={() => setStep(0)} className="px-6 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors">← Back</button>
              <button
                onClick={() => form.date && setStep(2)}
                disabled={!form.date}
                className="px-8 py-3 rounded-xl bg-[#D4AF37] text-black text-sm font-bold shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Person Details ── */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300 max-w-2xl mx-auto">
            {/* Number of persons */}
            <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/5">
              <label className="text-sm font-semibold text-[#D4AF37]">
                Number of Devotees
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setNumPersons(form.numPersons - 1)}
                  className="w-8 h-8 rounded-full border border-white/20 text-white/50 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-all"
                >
                  −
                </button>
                <span className="font-heading text-2xl text-ivory w-6 text-center">{form.numPersons}</span>
                <button
                  onClick={() => setNumPersons(form.numPersons + 1)}
                  className="w-8 h-8 rounded-full border border-white/20 text-white/50 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-all"
                >
                  +
                </button>
              </div>
            </div>

            {/* Person cards */}
            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {form.persons.map((person, i) => (
                <div key={i} className="p-4 bg-black/30 rounded-2xl border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center text-[10px] font-bold">
                      {i + 1}
                    </span>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37]">Devotee</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={person.name}
                        onChange={e => updatePerson(i, "name", e.target.value)}
                        className="w-full px-3 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Star (Nakshatra) *"
                        value={person.star}
                        onChange={e => updatePerson(i, "star", e.target.value)}
                        className="w-full px-3 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Gothram"
                        value={person.gothram}
                        onChange={e => updatePerson(i, "gothram", e.target.value)}
                        className="w-full px-3 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-ivory placeholder:text-white/30 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-between pt-2">
              <button onClick={() => setStep(1)} className="px-6 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors">← Back</button>
              <button
                onClick={() => setStep(3)}
                disabled={form.persons.some(p => !p.name || !p.star)}
                className="px-8 py-3 rounded-xl bg-[#D4AF37] text-black text-sm font-bold shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Review Booking →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Review ── */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300 max-w-xl mx-auto">
            <div className="p-1 rounded-2xl bg-gradient-to-b from-[#D4AF37]/30 to-transparent">
              <div className="bg-black/60 backdrop-blur-md rounded-[15px] p-5 space-y-4">
                {[
                  { label: "Service",    value: selectedService?.label },
                  { label: "Date",       value: form.date },
                  { label: "Session",    value: form.session.replace("_", " ") },
                  { label: "Persons",    value: `${form.numPersons} devotee${form.numPersons > 1 ? "s" : ""}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">{label}</span>
                    <span className="text-sm font-bold text-[#D4AF37] capitalize">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notice about payment */}
            <div className="flex gap-3 p-4 bg-[#8A1F11]/20 border border-[#8A1F11]/50 rounded-2xl items-center">
              <span className="text-[#8A1F11] shrink-0 text-xl">⚡</span>
              <p className="text-[11px] text-white/70 leading-relaxed">
                You will be redirected to the secure payment gateway. Your slot will be held for <strong className="text-white">15 minutes</strong> during payment.
              </p>
            </div>

            <div className="flex gap-3 justify-between pt-2">
              <button onClick={() => setStep(2)} className="px-6 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors">← Back</button>
              <button
                onClick={() => alert("This is a UI demo. Payment integration coming soon!")}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#8A1F11] to-[#5A1209] border border-[#D4AF37]/30 text-white text-sm font-bold shadow-lg hover:shadow-[0_0_20px_rgba(138,31,17,0.4)] transition-all"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
