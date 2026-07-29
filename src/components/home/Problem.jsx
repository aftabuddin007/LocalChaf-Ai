// src/components/home/Problem.jsx
"use client";
import React from "react";
import { AlertCircle, Layers, ShieldAlert } from "lucide-react";
import { problemData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Problem() {
  const icons = [
    <ShieldAlert className="w-6 h-6 text-rose-500" />,
    <Layers className="w-6 h-6 text-amber-500" />,
    <AlertCircle className="w-6 h-6 text-violet-500" />
  ];

  return (
    <section id="problem" className="py-20 bg-brand-dark relative">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="The Challenge"
          title={problemData.title}
          subtitle={problemData.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problemData.problems.map((prob, i) => (
            <AnimatedWrapper
              key={prob.id}
              delay={i * 0.1}
              variant="fadeUp"
              className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden"
            >
              {/* Top border glow line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
              
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                {icons[i] || <AlertCircle className="w-6 h-6 text-white" />}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{prob.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                {prob.description}
              </p>

              <div className="pt-4 border-t border-slate-900/60 mt-auto">
                <span className="text-xs font-semibold uppercase text-brand-cyan tracking-wider block mb-1">
                  Key Metric
                </span>
                <span className="text-sm text-slate-300 font-medium">
                  {prob.metric}
                </span>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
