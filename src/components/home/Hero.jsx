// src/components/home/Hero.jsx
"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play, Sparkles, Star, MapPin, Clock, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { heroData } from "@/data/data";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

// Mobile App Mockup component
function AppMockup() {
  return (
    <div className="relative w-[270px] sm:w-[300px] mx-auto phone-float">
      {/* Phone Frame */}
      <div className="relative w-full aspect-[9/19] rounded-[3rem] bg-slate-950 border-[3px] border-slate-700/80 shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden">
        
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-950 rounded-full z-20 flex items-center justify-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-slate-800" />
          <div className="w-8 h-1.5 rounded-full bg-slate-800" />
        </div>
        
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 h-10 z-10 px-5 flex items-end justify-between pb-1.5">
          <span className="text-[9px] font-semibold text-slate-400">9:41</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5 items-end">
              <div className="w-1 h-1.5 bg-slate-400 rounded-sm" />
              <div className="w-1 h-2 bg-slate-400 rounded-sm" />
              <div className="w-1 h-2.5 bg-slate-400 rounded-sm" />
              <div className="w-1 h-3 bg-brand-cyan rounded-sm" />
            </div>
          </div>
        </div>

        {/* App Content */}
        <div className="absolute inset-0 bg-slate-950 overflow-y-auto pt-11 scrollbar">
          {/* App Header */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-slate-900">
            <div>
              <p className="text-[9px] text-slate-500 font-medium">Good morning 👋</p>
              <p className="text-[11px] font-bold text-white">Rafiq Ahmed</p>
            </div>
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan p-[1.5px]">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-[8px] font-bold text-white">RA</div>
            </div>
          </div>

          {/* AI Recommendation Banner */}
          <div className="mx-3 mt-3 rounded-2xl bg-gradient-to-r from-brand-purple/30 to-brand-cyan/20 border border-brand-purple/25 p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Cpu className="w-2.5 h-2.5 text-brand-cyan" />
              <span className="text-[8px] font-bold text-brand-cyan uppercase tracking-wider">AI Pick For You</span>
            </div>
            <p className="text-[10px] font-bold text-white leading-tight">Kacchi Biryani</p>
            <p className="text-[8px] text-slate-400 mt-0.5">95% match · Chef Nasrin · 1.2km</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[9px] font-extrabold text-brand-cyan">৳ 280</span>
              <button className="ml-auto text-[8px] bg-brand-purple/80 text-white px-2 py-0.5 rounded-full font-bold">Order Now</button>
            </div>
          </div>

          {/* Food Cards */}
          <div className="px-3 mt-3">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2">Trending Near You</p>
            <div className="space-y-2">
              {[
                { name: "Chicken Biryani", chef: "Chef Karim", rating: "4.9", price: "৳ 220", time: "25 min", img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=200&q=80" },
                { name: "Thai Green Curry", chef: "Chef Lipika", rating: "4.8", price: "৳ 190", time: "30 min", img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=200&q=80" },
                { name: "Gourmet Burger", chef: "Chef Karim", rating: "4.7", price: "৳ 250", time: "20 min", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80" },
              ].map((item) => (
                <div key={item.name} className="flex items-center gap-2.5 bg-slate-900/70 border border-slate-800/60 rounded-xl p-2">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 relative">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-bold text-white truncate">{item.name}</p>
                    <p className="text-[7px] text-slate-500">{item.chef}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[7px] text-amber-400 flex items-center gap-0.5">
                        <Star className="w-2 h-2 fill-amber-400" />{item.rating}
                      </span>
                      <span className="text-[7px] text-slate-600">·</span>
                      <span className="text-[7px] text-slate-400 flex items-center gap-0.5">
                        <Clock className="w-2 h-2" />{item.time}
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] font-extrabold text-brand-cyan shrink-0">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Order Tracker */}
          <div className="mx-3 mt-3 mb-3 rounded-2xl border border-brand-cyan/20 bg-brand-cyan/5 p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
              <span className="text-[8px] font-bold text-brand-cyan">Order #3049 — On the way!</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[8px] text-slate-400">ETA: <span className="text-white font-bold">12 mins</span></span>
              <div className="flex -space-x-1">
                <div className="w-4 h-4 rounded-full bg-brand-purple/30 border border-brand-purple/40" />
                <div className="w-4 h-4 rounded-full bg-brand-cyan/30 border border-brand-cyan/40" />
              </div>
            </div>
          </div>

          {/* Bottom Nav */}
          <div className="sticky bottom-0 bg-slate-950/95 backdrop-blur-md border-t border-slate-900 px-4 py-2 flex justify-around">
            {["🏠", "🔍", "❤️", "👤"].map((icon, i) => (
              <button key={i} className={`w-8 h-8 flex items-center justify-center text-base rounded-xl ${i === 0 ? "bg-brand-purple/20" : ""}`}>
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute -right-4 top-16 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2 shadow-xl"
      >
        <div className="flex items-center gap-1.5">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-[10px] font-bold text-white">4.9 Rating</span>
        </div>
        <p className="text-[9px] text-slate-400 mt-0.5">50K+ Reviews</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute -left-6 top-1/3 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2 shadow-xl"
      >
        <div className="flex items-center gap-1.5">
          <span className="text-sm">👩‍🍳</span>
          <div>
            <p className="text-[9px] font-bold text-white">10K+ Chefs</p>
            <p className="text-[8px] text-brand-cyan">Online Now</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute -right-3 bottom-28 bg-brand-purple/90 backdrop-blur-md border border-brand-purple/40 rounded-2xl px-3 py-2 shadow-xl"
      >
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-white" />
          <div>
            <p className="text-[9px] font-bold text-white">Dhaka, BD</p>
            <p className="text-[8px] text-purple-200">14 Chefs Near You</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 bg-brand-dark overflow-hidden grid-bg"
    >
      {/* Background Glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-brand-purple/20 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-brand-cyan/10 blur-[140px] rounded-full animate-float pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[160px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-300 mb-8"
            >
              <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" />
              <span>{heroData.badge}</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-white"
            >
              {heroData.title.first}{" "}
              <span className="shimmer-text">
                {heroData.title.highlight}
              </span>
              <br />
              {heroData.title.second}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">
                {heroData.title.third}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-7 text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-8"
            >
              {heroData.subtitle}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Button
                variant="primary"
                size="lg"
                className="gap-2 w-full sm:w-auto"
              >
                {heroData.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="gap-2 w-full sm:w-auto"
              >
                <Play className="w-4 h-4 fill-brand-cyan text-brand-cyan" />
                {heroData.ctaSecondary}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto lg:mx-0"
            >
              {heroData.stats.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg px-4 py-5 hover:border-brand-cyan/40 transition-all duration-300 text-center"
                >
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {item.value}
                    <span className="text-brand-cyan">{item.suffix}</span>
                  </h3>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Trust Line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-8 text-xs text-slate-600 text-center lg:text-left"
            >
              🇧🇩 Built for Bangladesh &nbsp;·&nbsp; 🤖 AI-Powered &nbsp;·&nbsp; 👩‍🍳 Home Chef Marketplace
            </motion.p>
          </div>

          {/* RIGHT — Mobile App Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end relative"
          >
            {/* Glow behind phone */}
            <div className="absolute inset-0 bg-gradient-radial from-brand-purple/20 via-transparent to-transparent rounded-full blur-2xl scale-150 pointer-events-none" />
            <AppMockup />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}