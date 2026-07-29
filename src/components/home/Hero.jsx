// src/components/home/Hero.jsx
"use client";

import React from "react";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { heroData } from "@/data/data";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 bg-brand-dark overflow-hidden grid-bg"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-brand-purple/20 blur-[120px] rounded-full animate-pulse pointer-events-none" />

      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-brand-cyan/15 blur-[140px] rounded-full animate-float pointer-events-none" />

      <Container className="relative z-10 text-center">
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
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-white max-w-5xl mx-auto"
        >
          {heroData.title.first}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-indigo-400 to-brand-cyan">
            {heroData.title.highlight}
          </span>

          <br />

          {heroData.title.second}

          <br />

          {heroData.title.third}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-8"
        >
          {heroData.subtitle}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5"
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
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {heroData.stats.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg px-6 py-7 hover:border-brand-cyan/40 transition-all duration-300"
            >
              <h3 className="text-4xl font-black text-white">
                {item.value}
                <span className="text-brand-cyan">{item.suffix}</span>
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 text-sm text-slate-500"
        >
          Built for Bangladesh • AI-Powered • Home Chef Marketplace
        </motion.p>
      </Container>
    </section>
  );
}