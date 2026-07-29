// src/components/home/Technology.jsx
"use client";
import React from "react";
import { Cpu, Lock, Network, ShieldCheck } from "lucide-react";
import { technologyData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Technology() {
  const icons = [
    <Network className="w-6 h-6 text-brand-cyan" />,
    <Cpu className="w-6 h-6 text-brand-purple" />,
    <Cpu className="w-6 h-6 text-indigo-400" />,
    <ShieldCheck className="w-6 h-6 text-teal-400" />
  ];

  return (
    <section id="technology" className="py-20 bg-brand-dark/95 relative overflow-hidden">
      {/* Dynamic glow grids overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Infrastructure Stack"
          title={technologyData.title}
          subtitle={technologyData.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {technologyData.techItems.map((item, i) => (
            <AnimatedWrapper
              key={i}
              delay={i * 0.1}
              variant={i % 2 === 0 ? "fadeRight" : "fadeLeft"}
              className="glass-card glass-card-hover p-8 rounded-3xl flex gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                {icons[i]}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
