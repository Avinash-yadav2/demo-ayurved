"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown, ArrowRight, Search, Stethoscope, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const CONCERNS = [
  { id: "immunity", label: "Immunity & Vitality" },
  { id: "skin", label: "Skin & Radiance" },
  { id: "hair", label: "Hair & Scalp Care" },
  { id: "joint", label: "Joint & Mobility" },
  { id: "mind", label: "Stress & Restful Sleep" },
];

export default function Navbar() {
  const { cart, setCartOpen, setSearchOpen, setConsultOpen, setActiveCategory } = useStore();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {showAnnouncement && (
        <div className="bg-forest text-ivory/90 text-xs tracking-wide py-2.5 px-4 relative z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center pr-6">
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-brass-light" />
            <p>
              Complimentary delivery across India on orders above{" "}
              <span className="font-medium text-white">₹499</span> &nbsp;·&nbsp; Classical AYUSH &amp; GMP Certified Formulations
            </p>
            <button
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/60 hover:text-ivory p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-stoneLine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="p-2 -ml-2 text-ink hover:text-forest"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-forest flex items-center justify-center text-ivory shrink-0 transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3c2.5 3.2 4 6.2 4 9a4 4 0 0 1-8 0c0-2.8 1.5-5.8 4-9Z" />
                  <path d="M12 12c-3.5-1.5-6.5-.5-8 1.5 1.5 2.8 4.8 4.2 8 3.5" />
                  <path d="M12 12c3.5-1.5 6.5-.5 8 1.5-1.5 2.8-4.8 4.2-8 3.5" />
                  <path d="M12 17v4" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-forest leading-none">
                  Shree Baidyanath
                </span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-ink-muted mt-1 leading-none">
                  Ayurveda · Est. 1917
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide text-ink/80">
              <div
                className="relative"
                onMouseEnter={() => setShopOpen(true)}
                onMouseLeave={() => setShopOpen(false)}
              >
                <button
                  onClick={() => setShopOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 py-2 hover:text-forest transition-colors"
                >
                  <span>Shop</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${shopOpen ? "rotate-180" : ""}`} />
                </button>

                {shopOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]">
                    <div className="bg-white border border-stoneLine rounded-2xl shadow-xl p-6 grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-brass font-semibold mb-3">
                          Shop by Concern
                        </p>
                        <ul className="space-y-2.5 text-sm">
                          {CONCERNS.map((c) => (
                            <li key={c.id}>
                              <button
                                onClick={() => {
                                  setShopOpen(false);
                                  setActiveCategory(c.id, true);
                                }}
                                className="text-ink/80 hover:text-forest flex items-center justify-between w-full text-left"
                              >
                                <span>{c.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-linen/70 rounded-xl p-4 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-brass font-semibold mb-2">
                            Daily Ritual Kits
                          </p>
                          <p className="font-serif text-lg text-forest leading-snug mb-2">
                            Thoughtfully paired formulations for consistent everyday balance.
                          </p>
                          <p className="text-xs text-ink-muted">Save up to 23% on curated 30-day routines.</p>
                        </div>
                        <a
                          href="#rituals"
                          onClick={() => setShopOpen(false)}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:text-brass"
                        >
                          Explore Rituals <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a href="#concerns" className="py-2 hover:text-forest transition-colors">Concerns</a>
              <a href="#formulations" className="py-2 hover:text-forest transition-colors">Formulations</a>
              <a href="#rituals" className="py-2 hover:text-forest transition-colors">Daily Rituals</a>
              <a href="#dosha-finder" className="py-2 hover:text-forest transition-colors">Dosha Guide</a>
              <a href="#heritage" className="py-2 hover:text-forest transition-colors">Our Heritage</a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search formulations"
                className="p-2 text-ink/80 hover:text-forest rounded-full hover:bg-linen/70"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              <button
                onClick={() => setConsultOpen(true)}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium tracking-wide px-4 py-2 rounded-full border border-forest/25 text-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Consult Vaidya</span>
              </button>

              <button
                onClick={() => setCartOpen(true)}
                aria-label="Open shopping bag"
                className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-xs font-medium"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Bag</span>
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold rounded-full bg-brass text-white">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50">
          <div onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-ink/40 backdrop-blur-sm" />
          <div className="relative w-80 max-w-[85vw] h-full bg-ivory shadow-2xl flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-stoneLine">
                <span className="font-serif text-xl font-semibold text-forest">Shree Baidyanath</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1.5 text-ink-muted hover:text-forest">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-4 text-base font-medium text-ink">
                <a href="#concerns" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-stoneLine/60 hover:text-forest">Shop by Concern</a>
                <a href="#formulations" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-stoneLine/60 hover:text-forest">Signature Formulations</a>
                <a href="#rituals" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-stoneLine/60 hover:text-forest">Daily Ritual Kits</a>
                <a href="#dosha-finder" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-stoneLine/60 hover:text-forest">Dosha Guide</a>
                <a href="#heritage" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-stoneLine/60 hover:text-forest">Our Heritage</a>
              </nav>
            </div>
            <div className="pt-6 border-t border-stoneLine space-y-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setConsultOpen(true);
                }}
                className="w-full py-3 px-4 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light"
              >
                Book Free Vaidya Consultation
              </button>
              <p className="text-xs text-center text-ink-muted">Classical Ayurveda · Crafted in India</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
