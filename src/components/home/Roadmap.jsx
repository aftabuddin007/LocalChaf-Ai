// src/components/home/Roadmap.jsx
"use client";
import React from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { roadmapData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-20 bg-brand-dark/95 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Product Roadmap"
          title={roadmapData.title}
          subtitle={roadmapData.subtitle}
        />

        {/* Timeline container */}
        <div className="relative border-l border-slate-800 max-w-3xl mx-auto pl-8 sm:pl-10 space-y-12">
          {/* Vertical Line Gradient Accent */}
          <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-gradient-to-b from-brand-purple via-brand-cyan to-slate-800" />

          {roadmapData.milestones.map((milestone, i) => {
            const isCompleted = milestone.status === "completed";
            const isCurrent = milestone.status === "current";

            return (
              <AnimatedWrapper
                key={milestone.title}
                delay={i * 0.1}
                variant="fadeUp"
                className="relative"
              >
                {/* Node icon in absolute track position */}
                <div className="absolute -left-[41px] sm:-left-[49px] top-1 flex items-center justify-center">
                  {isCompleted ? (
                    <div className="w-6 h-6 rounded-full bg-brand-cyan/20 border border-brand-cyan flex items-center justify-center text-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-6 h-6 rounded-full bg-brand-purple/20 border border-brand-purple flex items-center justify-center text-brand-purple shadow-[0_0_15px_rgba(139,92,246,0.3)] relative">
                      <span className="absolute inset-0 rounded-full animate-ping bg-brand-purple/30" />
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                      <Circle className="w-2.5 h-2.5 fill-slate-800" />
                    </div>
                  )}
                </div>

                {/* Milestone details block */}
                <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                  {/* Subtle corner badge for Quarter */}
                  <div className="absolute top-0 right-0 px-4 py-1 bg-white/5 border-b border-l border-white/10 rounded-bl-2xl text-[10px] font-bold tracking-widest text-slate-400">
                    {milestone.quarter}
                  </div>

                  <div className="flex items-center gap-3 mb-2 mt-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {milestone.title}
                    </h3>
                    {isCurrent && (
                      <span className="text-[9px] font-extrabold uppercase bg-brand-purple/15 text-brand-purple border border-brand-purple/20 px-2 py-0.5 rounded-full tracking-wider">
                        In Progress
                      </span>
                    )}
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </AnimatedWrapper>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
