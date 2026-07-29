// src/components/home/Market.jsx
"use client";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { marketData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

const REGIONS = [
  { city: "Dhaka", chefs: 5200, emoji: "🏙️", desc: "Capital & Largest Hub" },
  { city: "Chattogram", chefs: 2400, emoji: "⚓", desc: "Port City Kitchen Hub" },
  { city: "Sylhet", chefs: 1100, emoji: "🍵", desc: "Tea Region Flavors" },
  { city: "Khulna", chefs: 850, emoji: "🐟", desc: "Hilsa & River Fish Cuisine" },
  { city: "Rajshahi", chefs: 450, emoji: "🥭", desc: "Mango & Sweet Delicacies" }
];

export default function Market() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="market" ref={ref} className="py-20 bg-brand-dark relative">
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Market Potential"
          title={marketData.title}
          subtitle={marketData.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {marketData.stats.map((stat, i) => (
            <AnimatedWrapper
              key={i}
              delay={i * 0.15}
              variant="fadeUp"
              className="glass-card p-8 rounded-3xl text-center border border-white/5 relative overflow-hidden"
            >
              {/* Highlight badge */}
              <div className="absolute top-0 right-0 px-4 py-1 bg-white/5 border-b border-l border-white/10 rounded-bl-2xl text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                Market Layer
              </div>

              <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4 mt-2">
                {stat.label}
              </h4>

              <div className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
                {stat.prefix}
                {inView ? (
                  <CountUp
                    start={0}
                    end={parseFloat(stat.value)}
                    decimals={stat.value.includes(".") ? 1 : 0}
                    duration={2.5}
                  />
                ) : (
                  <span>0</span>
                )}
                {stat.suffix}
              </div>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {stat.desc}
              </p>
            </AnimatedWrapper>
          ))}
        </div>

        {/* Growth Rate Highlight Badge */}
        <AnimatedWrapper
          delay={0.5}
          variant="zoomIn"
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-brand-purple/10 to-brand-cyan/10 border border-brand-purple/20 px-8 py-5 rounded-3xl">
            <span className="text-sm font-semibold tracking-wider text-slate-300">
              Projected Sector Growth Rate:
            </span>
            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan">
              {marketData.growthRate}
            </span>
          </div>
        </AnimatedWrapper>

        {/* Bangladesh Active Regions */}
        <AnimatedWrapper delay={0.2} variant="fadeUp" className="mt-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/5">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">🇧🇩</span>
              <div>
                <h3 className="text-xl font-bold text-white">Active Chef Hubs Across Bangladesh</h3>
                <p className="text-slate-400 text-sm mt-0.5">Real-time kitchen activity across major cities</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {REGIONS.map((region, i) => (
                <AnimatedWrapper key={region.city} delay={i * 0.08} variant="zoomIn">
                  <div className="group bg-slate-950/60 border border-slate-800 hover:border-brand-purple/50 rounded-2xl p-5 text-center cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-purple/10">
                    <div className="text-2xl mb-2">{region.emoji}</div>
                    <h4 className="text-sm font-bold text-white mb-1">{region.city}</h4>
                    <p className="text-[10px] text-slate-500 mb-3 leading-tight">{region.desc}</p>
                    <div className="flex items-center justify-center gap-1.5">
                      <span className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse" />
                      <span className="text-brand-cyan font-extrabold text-sm">
                        {inView ? (
                          <CountUp start={0} end={region.chefs} duration={2} separator="," />
                        ) : "0"}
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold mt-1 block">Active Chefs</span>
                  </div>
                </AnimatedWrapper>
              ))}
            </div>
          </div>
        </AnimatedWrapper>
      </Container>
    </section>
  );
}

