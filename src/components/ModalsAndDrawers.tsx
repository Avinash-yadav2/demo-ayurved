"use client";

import React, { useState } from "react";
import { X, ShoppingBag, Search, CheckCircle2 } from "lucide-react";
import { PRODUCTS, formatINR } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function ModalsAndDrawers() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    consultOpen,
    setConsultOpen,
    quickViewProduct,
    setQuickViewProduct,
    toast,
    showToast,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
  } = useStore();

  const [query, setQuery] = useState("");
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const threshold = 499;
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));

  const searchMatches = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.benefit.toLowerCase().includes(query.toLowerCase()) ||
          p.ingredients.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <>
      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div onClick={() => setCartOpen(false)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-ivory shadow-2xl flex flex-col">
            <div className="px-6 py-5 border-b border-stoneLine flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-forest" />
                <h2 className="font-serif text-2xl font-semibold text-forest">Your Apothecary Bag</h2>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="p-1.5 text-ink-muted hover:text-forest">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3.5 bg-sage/70 border-b border-stoneLine">
              <p className="text-xs font-medium text-forest mb-2">
                {subtotal >= threshold
                  ? "Complimentary express delivery unlocked!"
                  : `Add ${formatINR(threshold - subtotal)} more for complimentary India shipping`}
              </p>
              <div className="w-full h-1.5 bg-stoneLine rounded-full overflow-hidden">
                <div className="h-full bg-forest rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <div className="w-12 h-12 rounded-full bg-linen flex items-center justify-center text-forest/60 mb-3">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="font-serif text-2xl text-forest">Your bag is empty</p>
                  <p className="text-xs text-ink-muted mt-1 max-w-xs">
                    Explore our classical formulations or curated daily rituals to begin.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3.5 bg-white p-3.5 rounded-2xl border border-stoneLine">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-lg font-semibold text-forest truncate">{item.name}</h4>
                      <p className="text-xs font-medium text-ink-muted">{formatINR(item.price)}</p>
                      <div className="flex items-center gap-2.5 mt-2">
                        <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-full border border-stoneLine flex items-center justify-center text-xs hover:border-forest">−</button>
                        <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-full border border-stoneLine flex items-center justify-center text-xs hover:border-forest">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-ink">{formatINR(item.price * item.qty)}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-[11px] text-ink-muted hover:text-red-700 mt-2 underline">
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-white border-t border-stoneLine space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-muted">Subtotal</span>
                <span className="font-serif text-2xl font-semibold text-forest">{formatINR(subtotal)}</span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={() => {
                  clearCart();
                  setCartOpen(false);
                  showToast("Order preview confirmed — thank you for choosing Shree Baidyanath!");
                }}
                className="w-full py-3.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <div onClick={() => setSearchOpen(false)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
          <div className="relative w-full max-w-xl bg-ivory border border-stoneLine rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-stoneLine">
              <Search className="w-4 h-4 text-ink-muted" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Kumkumadi, Ashwagandha, Joint Balm, Sleep..."
                className="flex-1 bg-transparent text-sm text-ink focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="p-1 text-ink-muted hover:text-forest">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-4 space-y-2">
              {searchMatches.length === 0 ? (
                <p className="text-sm text-ink-muted text-center py-8">No formulations found for &ldquo;{query}&rdquo;.</p>
              ) : (
                searchMatches.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-3 p-3 rounded-2xl hover:bg-white border border-transparent hover:border-stoneLine">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="font-serif text-lg font-semibold text-forest truncate">{p.name}</p>
                        <p className="text-xs text-ink-muted truncate">{p.benefit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-semibold text-ink">{formatINR(p.price)}</span>
                      <button
                        onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })}
                        className="px-3 py-1.5 rounded-full bg-forest text-ivory text-[11px] font-medium hover:bg-forest-light"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setQuickViewProduct(null)} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-2xl bg-ivory rounded-3xl border border-stoneLine shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2">
            <div className="bg-linen aspect-[4/3] sm:aspect-auto">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-brass">{quickViewProduct.format}</span>
                  <button onClick={() => setQuickViewProduct(null)} aria-label="Close" className="p-1 text-ink-muted hover:text-forest">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-serif text-3xl font-semibold text-forest mt-1">{quickViewProduct.name}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{quickViewProduct.benefit}</p>
                <div className="mt-4 pt-4 border-t border-stoneLine space-y-2.5 text-xs">
                  <div><span className="font-semibold text-ink">Key Botanicals:</span> <span className="text-ink-muted">{quickViewProduct.ingredients}</span></div>
                  <div><span className="font-semibold text-ink">How to Use:</span> <span className="text-ink-muted">{quickViewProduct.usage}</span></div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-stoneLine flex items-center justify-between gap-4">
                <div>
                  <span className="text-xl font-semibold text-forest">{formatINR(quickViewProduct.price)}</span>
                  {quickViewProduct.mrp > quickViewProduct.price && (
                    <span className="text-xs text-ink-muted line-through ml-1.5">{formatINR(quickViewProduct.mrp)}</span>
                  )}
                </div>
                <button
                  onClick={() => {
                    addToCart({
                      id: quickViewProduct.id,
                      name: quickViewProduct.name,
                      price: quickViewProduct.price,
                      image: quickViewProduct.image,
                    });
                    setQuickViewProduct(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-forest text-ivory text-xs font-medium hover:bg-forest-light"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      {consultOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setConsultOpen(false)} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-lg bg-ivory rounded-3xl border border-stoneLine shadow-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-brass font-semibold">Complimentary Care</p>
                <h2 className="font-serif text-3xl font-medium text-forest mt-1">Consult a Shree Baidyanath Vaidya</h2>
              </div>
              <button onClick={() => setConsultOpen(false)} aria-label="Close" className="p-1.5 text-ink-muted hover:text-forest">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-ink-muted mb-6">
              Speak with an accredited Ayurvedic physician for a personalized daily routine and formulation plan.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setConsultOpen(false);
                showToast(`Consultation requested for ${consultName}. Our Vaidya desk will call shortly.`);
                setConsultName("");
                setConsultPhone("");
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-ink mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={consultName}
                  onChange={(e) => setConsultName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-stoneLine text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={consultPhone}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-stoneLine text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1.5">Primary Wellness Focus</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-white border border-stoneLine text-sm focus:outline-none focus:border-forest">
                    <option>Immunity &amp; Vitality</option>
                    <option>Skin &amp; Radiance</option>
                    <option>Hair &amp; Scalp Health</option>
                    <option>Joint &amp; Mobility</option>
                    <option>Stress &amp; Restful Sleep</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light mt-2">
                Request Complimentary Call
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-forest text-ivory text-xs sm:text-sm font-medium shadow-xl border border-ivory/15">
          <CheckCircle2 className="w-4 h-4 text-brass-light shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
