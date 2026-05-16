"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Utensils, Sparkles, Clock, MapPin, Phone, ChevronRight, 
  CheckCircle, Star, Heart, Calendar, Users, Layers, 
  Coffee, ShieldCheck, Soup
} from "lucide-react";

// ==========================================
// CENTRAL CONFIG: हॉटेलचे नाव, मेनू आणि नंबर एका मिनिटात बदला!
// ==========================================
const RESTAURANT_CONFIG = {
  brandName: "THE GRAND LATUR",
  tagline: "Where Every Flavor Tells A Story of Royal Maharashtrian Hospitality",
  phone: "+91 9967666084",
  email: "dine@thegrandlatur.com",
  address: "Main VIP Road, Opposite Town Hall, Latur - 413512",
  whatsappMessage: "Hello The Grand Latur! I want to reserve a VIP Table / Book a Catering Event.",

  categories: ["All", "Starters", "Main Course", "Royal Desserts"],

  menu: [
    { name: "Latur Special Shahi Thali", category: "Main Course", price: "₹380", desc: "A magnificent royal assembly of authentic local flavors, handmade bhakri, subji, and special sweet basundi.", tag: "Bestseller" },
    { name: "Smoked Paneer Angara", category: "Starters", price: "₹240", desc: "Clay-oven roasted premium cottage cheese cubes infused with natural charcoal smoke and spices.", tag: "Chef Special" },
    { name: "Kaju Malai Kofta Luxe", category: "Main Course", price: "₹290", desc: "Rich cashew nut gravy featuring velvety melt-in-mouth cottage cheese dumplings.", tag: "Premium" },
    { name: "Saffron Apricot Elixir", category: "Royal Desserts", price: "₹180", desc: "Pure Kashmiri saffron stewed apricots topped with organic churned sweet cream.", tag: "New" }
  ]
};

export default function PremiumDining() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const filteredMenu = activeCategory === "All" 
    ? RESTAURANT_CONFIG.menu 
    : RESTAURANT_CONFIG.menu.filter(item => item.category === activeCategory);

  const handleWhatsAppBooking = () => {
    const encoded = encodeURIComponent(RESTAURANT_CONFIG.whatsappMessage);
    window.open(`https://wa.me/${RESTAURANT_CONFIG.phone.replace(/[^0-9]/g, "")}?text=${encoded}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-600 selection:text-neutral-950 antialiased">
      
      {/* 1. Translucent Aesthetic Header */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-stone-950/60 border-b border-stone-900/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-serif text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 uppercase">
            <Utensils className="h-6 w-6 text-amber-300 animate-pulse" />
            {RESTAURANT_CONFIG.brandName}
          </div>
          <button onClick={handleWhatsAppBooking} className="bg-gradient-to-r from-amber-400 to-yellow-200 hover:from-amber-500 hover:to-yellow-300 text-stone-950 px-6 py-2.5 rounded-xl font-black text-xs tracking-widest uppercase transition-all shadow-lg shadow-amber-500/10 hover:scale-105">
            Book Table
          </button>
        </div>
      </header>

      {/* 2. Elegant Royal Hero Hub */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-900 via-stone-950 to-stone-950">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest inline-flex items-center gap-1.5">
              👑 #1 Premium Dining Destination in Latur
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-white mt-6 mb-6 leading-[1.1] bg-gradient-to-b from-white via-stone-100 to-stone-400 bg-clip-text text-transparent">
              {RESTAURANT_CONFIG.tagline}
            </h1>
            <p className="text-stone-400 text-sm md:text-base mb-8 leading-relaxed max-w-xl">
              Experience authentic Maharashtrian culinary legacy blended beautifully with global fine-dine standards. A warm sanctuary tailored for food connoisseurs and beautiful family gatherings.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleWhatsAppBooking} className="bg-amber-400 hover:bg-amber-500 text-stone-950 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-amber-400/10 flex items-center gap-2 hover:scale-105">
                Explore Catering Packages <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>

          {/* Premium Right Food Aesthetic Display */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[420px] rounded-3xl overflow-hidden border border-stone-900 shadow-2xl p-2 bg-stone-900/20">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200" 
              alt="The Grand Latur Fine Dine Experience" 
              className="w-full h-full object-cover rounded-2xl filter brightness-90" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/10 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>
      </section>

      {/* 3. Dynamic Interactive Digital Menu Matrix */}
      <section className="py-24 bg-stone-950 border-t border-stone-900/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-400 font-extrabold uppercase tracking-widest text-xs">Curated Gastronomy</span>
            <h2 className="text-3xl md:text-5xl font-serif font-black mt-3 text-white uppercase tracking-tight">Our Masterpiece Menu</h2>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-10">
              {RESTAURANT_CONFIG.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                    activeCategory === cat 
                      ? "bg-amber-400 text-stone-950 border-amber-400 shadow-md shadow-amber-400/10" 
                      : "bg-stone-900/40 text-stone-400 border-stone-900 hover:text-white hover:border-stone-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              {filteredMenu.map((item, idx) => (
                <motion.div 
                  layout
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="p-6 bg-gradient-to-b from-stone-900/40 to-stone-900/10 border border-stone-900 rounded-2xl flex flex-col justify-between relative group hover:border-amber-400/10 transition-colors"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-base font-bold text-white uppercase tracking-wide flex items-center gap-2">
                        {item.name}
                        {item.tag && <span className="bg-amber-500/10 text-amber-300 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-amber-500/20 tracking-wider">{item.tag}</span>}
                      </h3>
                      <span className="font-serif font-black text-amber-200 text-base">{item.price}</span>
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed max-w-xl">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Luxury Table & Imperial Banquet Concierge Form */}
      <section className="py-24 border-t border-stone-900/60 bg-stone-900/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 p-8 md:p-12 border border-stone-900 rounded-3xl grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-black uppercase text-white tracking-tight mb-4">Imperial Table Concierge</h2>
              <p className="text-stone-400 text-sm leading-relaxed mb-8">Skip the weekend rush. Secure an elite lounge or book our majestic imperial banquet hall for family functions and corporate meetups instantly.</p>
              
              <div className="space-y-4 text-xs font-semibold uppercase tracking-wider text-stone-300">
                <div className="flex gap-4 items-center">
                  <span className="bg-stone-950 border border-stone-900 p-2.5 rounded-xl text-amber-400"><MapPin size={16} /></span>
                  <span>{RESTAURANT_CONFIG.address}</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="bg-stone-950 border border-stone-900 p-2.5 rounded-xl text-yellow-200"><Phone size={16} /></span>
                  <span>{RESTAURANT_CONFIG.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-stone-950 p-6 md:p-8 rounded-2xl border border-stone-900 shadow-2xl">
              <h3 className="font-black text-xs uppercase tracking-widest text-white mb-6 text-center">Secure VIP Reservation</h3>
              {submitted ? (
                <p className="text-amber-400 font-bold text-center py-12 text-xs uppercase tracking-widest animate-pulse">Routing reservation matrix to Restaurant Captain via WhatsApp...</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); setTimeout(handleWhatsAppBooking, 1000); }} className="space-y-4">
                  <input type="text" placeholder="Guest Full Name" required className="w-full bg-stone-900 border border-stone-900 rounded-xl px-4 py-3.5 text-xs focus:border-amber-400 outline-none text-stone-100 transition-all uppercase tracking-wide" />
                  <input type="text" placeholder="WhatsApp Contact Number" required className="w-full bg-stone-900 border border-stone-900 rounded-xl px-4 py-3.5 text-xs focus:border-amber-400 outline-none text-stone-100 transition-all uppercase tracking-wide" />
                  <button type="submit" className="w-full bg-gradient-to-r from-amber-400 to-yellow-200 text-stone-950 font-black py-4 rounded-xl text-xs tracking-widest uppercase transition-all shadow-md shadow-amber-400/5 hover:scale-[1.01]">Request Royal Lounge</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="py-8 border-t border-stone-900 bg-stone-950 text-center text-[10px] text-stone-600 font-bold tracking-widest uppercase">
        © 2026 {RESTAURANT_CONFIG.brandName}. Orchestrated by AyushNexa Solutions AI.
      </footer>

    </div>
  );
}