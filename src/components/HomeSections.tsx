"use client";

import React, { useState } from "react";
import { Sun, Sparkles, Leaf, Activity, Flame, Moon, Star, Wind, Droplets, ArrowRight } from "lucide-react";
import { DOSHA_DATA, PRODUCTS, RITUALS, formatINR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const CONCERN_CARDS = [
  { id: "immunity", title: "Immunity & Vitality", desc: "Daily ojas & defense", icon: Sun },
  { id: "skin", title: "Skin & Radiance", desc: "Natural glow & clarity", icon: Sparkles },
  { id: "hair", title: "Hair & Scalp", desc: "Root strength & lustre", icon: Leaf },
  { id: "joint", title: "Joint & Mobility", desc: "Muscle & bone comfort", icon: Activity },
  { id: "gut", title: "Digestion & Gut", desc: "Agni & gentle detox", icon: Flame },
  { id: "mind", title: "Stress & Sleep", desc: "Calm mind & deep rest", icon: Moon },
];

const CATEGORIES = [
  { id: "all", label: "All Remedies" },
  { id: "immunity", label: "Immunity & Gut" },
  { id: "skin", label: "Skin & Glow" },
  { id: "hair", label: "Hair Care" },
  { id: "joint", label: "Joint & Relief" },
  { id: "mind", label: "Mind & Sleep" },
];

export default function HomeSections() {
  const { activeCategory, setActiveCategory, addToCart, setQuickViewProduct, setConsultOpen } = useStore();
  const [dosha, setDosha] = useState<"vata" | "pitta" | "kapha">("vata");

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const doshaInfo = DOSHA_DATA[dosha];
  const doshaProducts = doshaInfo.products
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      {/* Shop by Concern */}
      <section id="concerns" className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-2">Tailored Care</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-forest tracking-tight">
                Shop by Wellness Concern
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Select a focus area to explore classical formulations designed around everyday balance and long-term vitality.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CONCERN_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  onClick={() => setActiveCategory(card.id, true)}
                  className="group text-left bg-white border border-stoneLine rounded-2xl p-5 hover:border-forest/40 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-sage text-forest flex items-center justify-center mb-4 group-hover:bg-forest group-hover:text-ivory transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-forest leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1">{card.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Signature Formulations */}
      <section id="formulations" className="py-16 sm:py-20 bg-linen/60 border-y border-stoneLine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-2">Apothecary Range</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-forest tracking-tight">
                Signature Formulations
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id, false)}
                  className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat.id
                      ? "bg-forest text-ivory"
                      : "bg-white border border-stoneLine text-ink-muted hover:text-forest"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
              <article
                key={p.id}
                className="group bg-white border border-stoneLine rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-forest/30 transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-linen overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ivory/95 text-[10px] font-semibold uppercase tracking-wider text-forest border border-stoneLine">
                      {p.format}
                    </span>
                    <button
                      onClick={() => setQuickViewProduct(p)}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-forest text-[11px] font-medium shadow-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-forest hover:text-ivory"
                    >
                      Quick View
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1 text-xs font-medium text-ink">
                        <Star className="w-3.5 h-3.5 text-brass fill-current" />
                        <span>{p.rating}</span>
                        <span className="text-ink-muted font-normal">({p.reviews})</span>
                      </div>
                      {p.mrp > p.price && (
                        <span className="text-[11px] font-medium text-brass">
                          {Math.round((1 - p.price / p.mrp) * 100)}% off
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-forest leading-snug">{p.name}</h3>
                    <p className="text-xs text-ink-muted mt-1.5 leading-relaxed line-clamp-2">{p.benefit}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-stoneLine/60 mt-1">
                  <div>
                    <span className="text-base font-semibold text-ink">{formatINR(p.price)}</span>
                    {p.mrp > p.price && (
                      <span className="text-xs text-ink-muted line-through ml-1.5">{formatINR(p.mrp)}</span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })}
                    className="px-4 py-2 rounded-full bg-forest text-ivory text-xs font-medium hover:bg-forest-light transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Rituals */}
      <section id="rituals" className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-2">Consistent Daily Care</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-forest tracking-tight">
                Build a Ritual That Stays With You
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Synergistic Ayurvedic bundles curated by our senior Vaidyas for effortless morning and evening routines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RITUALS.map((r) => (
              <article
                key={r.id}
                className="bg-white border border-stoneLine rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-linen overflow-hidden">
                    <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-forest text-ivory text-[10px] font-semibold uppercase tracking-wider">
                      {r.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-medium text-brass uppercase tracking-wider mb-1">{r.subtitle}</p>
                    <h3 className="font-serif text-2xl font-semibold text-forest">{r.name}</h3>
                    <p className="text-xs sm:text-sm text-ink-muted mt-2 leading-relaxed">{r.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 flex items-center justify-between border-t border-stoneLine/60 pt-4">
                  <div>
                    <span className="text-lg font-semibold text-ink">{formatINR(r.price)}</span>
                    <span className="text-xs text-ink-muted line-through ml-1.5">{formatINR(r.mrp)}</span>
                  </div>
                  <button
                    onClick={() => addToCart({ id: r.id, name: r.name, price: r.price, image: r.image })}
                    className="px-4 py-2 rounded-full border border-forest text-forest text-xs font-semibold hover:bg-forest hover:text-ivory transition-colors"
                  >
                    Add Kit
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dosha Finder */}
      <section id="dosha-finder" className="py-16 sm:py-20 bg-forest text-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass-light font-semibold mb-2">Personalized Guidance</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight">
              Find Your Ayurvedic Ritual
            </h2>
            <p className="mt-3 text-sm text-ivory/75">
              Select your primary focus right now to receive a Vaidya-curated Dosha insight and matching Shree Baidyanath formulations.
            </p>
          </div>

          <div className="bg-ivory text-ink rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
              {[
                { key: "vata" as const, tag: "Vata Balance", title: "Calm, Sleep & Joints", sub: "Restless mind, dry skin, fatigue, or stiffness", icon: Wind },
                { key: "pitta" as const, tag: "Pitta Balance", title: "Glow, Cooling & Hair", sub: "Dullness, sensitivity, hair thinning, or acidity", icon: Sun },
                { key: "kapha" as const, tag: "Kapha Balance", title: "Immunity & Vitality", sub: "Sluggish digestion, low energy, or seasonal defense", icon: Droplets },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = dosha === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => setDosha(opt.key)}
                    className={`text-left p-4 rounded-2xl transition-all ${
                      active ? "border-2 border-forest bg-sage/70" : "border border-stoneLine bg-white hover:border-forest/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-brass">{opt.tag}</span>
                      <Icon className="w-4 h-4 text-forest" />
                    </div>
                    <p className="font-serif text-xl font-semibold text-forest">{opt.title}</p>
                    <p className="text-xs text-ink-muted mt-1">{opt.sub}</p>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-stoneLine pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-brass font-semibold mb-1.5">Recommended Path</p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">{doshaInfo.title}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{doshaInfo.summary}</p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doshaProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-linen/70 border border-stoneLine">
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg font-semibold text-forest truncate">{p.name}</p>
                      <p className="text-xs text-ink-muted">{formatINR(p.price)}</p>
                      <button
                        onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })}
                        className="mt-1.5 text-[11px] font-semibold text-forest underline underline-offset-2 hover:text-brass"
                      >
                        + Add to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-stoneLine shadow-sm">
                <img
                  src="/images/heritage-craft.jpg"
                  alt="Traditional Ayurvedic herb preparation with brass mortar and terracotta bowls"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-ivory/95 backdrop-blur-sm border border-stoneLine rounded-2xl px-5 py-3.5">
                  <p className="font-serif text-2xl font-semibold text-forest leading-none">100+ Years</p>
                  <p className="text-[11px] uppercase tracking-wider text-ink-muted mt-1">Of Unbroken Ayurvedic Lineage</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-3">The Shree Baidyanath Standard</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-forest leading-[1.12] tracking-tight">
                Quiet Craftsmanship.
                <br />
                Uncompromising Botanical Purity.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed">
                True Ayurveda cannot be rushed. Every Shree Baidyanath oil, lehyam, and decoction follows classical slow-infusion methods—honoring harvest seasons, exact herbal ratios, and rigorous modern laboratory verification.
              </p>

              <div className="mt-8 space-y-5 border-t border-stoneLine pt-7">
                {[
                  ["01", "Ethically Harvested Indian Botanicals", "Wild-crafted and farm-sourced roots, barks, and resins selected at peak potency."],
                  ["02", "Slow Classical Snehapaka Preparation", "Traditional gentle simmering extracts fat- and water-soluble actives without synthetic fillers."],
                  ["03", "Clinical Quality & Vaidya Guidance", "Every batch is lab-verified for purity and backed by one-on-one practitioner consultations."],
                ].map(([num, title, desc]) => (
                  <div key={num} className="flex items-start gap-4">
                    <span className="font-serif text-xl text-brass font-semibold leading-none mt-0.5">{num}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{title}</h3>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setConsultOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-colors"
                >
                  <span>Book a Free Vaidya Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a href="#formulations" className="text-sm font-medium text-forest underline underline-offset-4 hover:text-brass">
                  View All Formulations
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-linen/60 border-t border-stoneLine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold mb-2">Community Notes</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-forest tracking-tight">
              Trusted Across Generations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "The Kumkumadi Tailam absorbs effortlessly without feeling heavy. Within four weeks my evening routine feels calmer and my skin looks noticeably more even.",
                name: "Ananya Deshmukh",
                city: "Pune",
              },
              {
                quote: "My parents have trusted Shree Baidyanath Mahanarayan formulations for years. The minimal packaging and consistent purity make it a staple in our home.",
                name: "Raghavendra Kulkarni",
                city: "Bengaluru",
              },
              {
                quote: "Pairing Ashwagandha Tablets with the Vaidya's simple evening wind-down advice transformed my sleep quality without any morning grogginess.",
                name: "Meera Nair",
                city: "New Delhi",
              },
            ].map((t) => (
              <article key={t.name} className="bg-white border border-stoneLine rounded-2xl p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-brass mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-xl text-ink leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="mt-6 pt-4 border-t border-stoneLine/70 flex items-center justify-between text-xs">
                  <span className="font-semibold text-forest">{t.name}</span>
                  <span className="text-ink-muted">{t.city} · Verified Buyer</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
