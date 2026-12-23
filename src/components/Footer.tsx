"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { setActiveCategory, setConsultOpen, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(`Welcome to Shree Baidyanath — seasonal notes will be sent to ${email.trim()}.`);
    setEmail("");
    showToast("Subscribed to Ritucharya Wellness Letters");
  };

  return (
    <footer className="bg-forest-dark text-ivory/85 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-ivory/10 border border-ivory/20 flex items-center justify-center text-ivory">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3c2.5 3.2 4 6.2 4 9a4 4 0 0 1-8 0c0-2.8 1.5-5.8 4-9Z" />
                  <path d="M12 12c-3.5-1.5-6.5-.5-8 1.5 1.5 2.8 4.8 4.2 8 3.5" />
                  <path d="M12 12c3.5-1.5 6.5-.5 8 1.5-1.5 2.8-4.8 4.2-8 3.5" />
                  <path d="M12 17v4" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold text-white tracking-tight block leading-none">
                  Shree Baidyanath
                </span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-ivory/55 mt-1 block">
                  Ayurveda · Est. 1917
                </span>
              </div>
            </div>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              Authentic classical Ayurvedic remedies, thoughtfully prepared for modern everyday health, stillness, and longevity.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-brass-light font-semibold mb-2">
              Seasonal Wellness Letters
            </p>
            <p className="font-serif text-2xl text-white mb-4">Receive Ritucharya guides &amp; private launches.</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-full bg-ivory/10 border border-ivory/20 text-sm text-white placeholder:text-ivory/45 focus:outline-none focus:border-brass-light"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-brass text-white text-sm font-medium hover:bg-brass-light transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
            {subscribed && <p className="text-xs text-brass-light mt-2.5">{subscribed}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-ivory/15 text-sm">
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-brass-light font-semibold mb-4">Formulations</h3>
            <ul className="space-y-2.5 text-ivory/70">
              <li><button onClick={() => setActiveCategory("immunity", true)} className="hover:text-white">Immunity &amp; Vitality</button></li>
              <li><button onClick={() => setActiveCategory("skin", true)} className="hover:text-white">Skin &amp; Radiance</button></li>
              <li><button onClick={() => setActiveCategory("hair", true)} className="hover:text-white">Hair &amp; Scalp Oils</button></li>
              <li><button onClick={() => setActiveCategory("joint", true)} className="hover:text-white">Joint &amp; Muscle Relief</button></li>
              <li><button onClick={() => setActiveCategory("mind", true)} className="hover:text-white">Stress &amp; Sleep</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-brass-light font-semibold mb-4">Wellness Care</h3>
            <ul className="space-y-2.5 text-ivory/70">
              <li><a href="#rituals" className="hover:text-white">Daily Ritual Kits</a></li>
              <li><a href="#dosha-finder" className="hover:text-white">Dosha Ritual Finder</a></li>
              <li><button onClick={() => setConsultOpen(true)} className="hover:text-white text-left">Consult an Ayurvedic Vaidya</button></li>
              <li><a href="#concerns" className="hover:text-white">Shop by Concern</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-brass-light font-semibold mb-4">Our House</h3>
            <ul className="space-y-2.5 text-ivory/70">
              <li><a href="#heritage" className="hover:text-white">Our 1917 Heritage</a></li>
              <li><a href="#heritage" className="hover:text-white">Classical Snehapaka Craft</a></li>
              <li><a href="#heritage" className="hover:text-white">AYUSH &amp; GMP Quality</a></li>
              <li><a href="#top" className="hover:text-white">Back to Top</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-brass-light font-semibold mb-4">Contact &amp; Care</h3>
            <ul className="space-y-2.5 text-ivory/70 text-xs sm:text-sm">
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 text-brass-light shrink-0 mt-0.5" /><span>+91 1800 102 1917 (Mon–Sat)</span></li>
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 text-brass-light shrink-0 mt-0.5" /><span>care@shreebaidyanath.in</span></li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-brass-light shrink-0 mt-0.5" /><span>Varanasi &amp; Jhansi Apothecary Houses, India</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>© 2026 Shree Baidyanath Ayurveda. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <span>AYUSH Certified</span>
            <span>·</span>
            <span>GMP Compliant</span>
            <span>·</span>
            <span>Cruelty-Free</span>
            <span>·</span>
            <span>Crafted in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
