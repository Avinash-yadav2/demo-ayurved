"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, BookOpen, ShieldCheck, Sprout, HeartHandshake } from "lucide-react";
import { HERO_SLIDES } from "@/data/catalog";

export default function HeroBanner() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(id);
  }, []);

  const active = HERO_SLIDES[slide];

  return (
    <section className="relative overflow-hidden bg-linen">
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center">
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <img src={s.image} alt={s.alt} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/80 to-ivory/15 sm:via-ivory/70" />
          </div>
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/15 text-forest text-[11px] font-semibold uppercase tracking-[0.18em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brass" />
              <span>{active.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-forest leading-[1.08] tracking-tight">
              {active.titleTop}
              <br />
              <span className="italic font-normal text-ink">{active.titleAccent}</span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed max-w-lg">
              {active.desc}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={active.primaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-all shadow-sm"
              >
                <span>{active.primaryText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#dosha-finder"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/85 backdrop-blur-sm border border-stoneLine text-forest text-sm font-medium hover:border-forest/40 hover:bg-white transition-all"
              >
                <span>Find Your Ritual</span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSlide(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === slide ? "w-8 bg-forest" : "w-2.5 bg-forest/25 hover:bg-forest/50"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              <button
                onClick={() => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full border border-forest/20 bg-ivory/80 flex items-center justify-center text-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSlide((s) => (s + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full border border-forest/20 bg-ivory/80 flex items-center justify-center text-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-y border-stoneLine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
            <TrustItem icon={<BookOpen className="w-4 h-4" />} title="Classical Shastra Texts" desc="Authentic Charaka & Sushruta ratios" />
            <TrustItem icon={<ShieldCheck className="w-4 h-4" />} title="AYUSH & GMP Certified" desc="Heavy-metal & purity batch tested" />
            <TrustItem icon={<Sprout className="w-4 h-4" />} title="Single-Origin Botanicals" desc="Ethically harvested across India" />
            <TrustItem icon={<HeartHandshake className="w-4 h-4" />} title="Vaidya-Guided Care" desc="Complimentary doctor consultations" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-sage flex items-center justify-center text-forest shrink-0">{icon}</div>
      <div>
        <p className="text-xs font-semibold text-ink">{title}</p>
        <p className="text-[11px] text-ink-muted">{desc}</p>
      </div>
    </div>
  );
}
