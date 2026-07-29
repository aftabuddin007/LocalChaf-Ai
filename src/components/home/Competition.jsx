// src/components/home/Competition.jsx
"use client";
import React from "react";
import { Check, Minus } from "lucide-react";
import { competitionData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Competition() {
  return (
    <section id="competition" className="py-20 bg-brand-dark relative">
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Market Position"
          title={competitionData.title}
          subtitle={competitionData.subtitle}
        />

        <AnimatedWrapper variant="zoomIn" className="w-full">
          <div className="glass-card rounded-3xl border border-slate-800/80 overflow-hidden overflow-x-auto shadow-xl">
            {/* Table wrapper */}
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-900 bg-slate-950/40">
                  <th className="p-6 text-sm font-semibold text-slate-400">Core Features</th>
                  {competitionData.competitors.map((comp) => (
                    <th
                      key={comp.name}
                      className={`p-6 text-center text-sm font-bold ${
                        comp.isUs
                          ? "text-brand-cyan bg-brand-purple/5 border-l border-r border-brand-purple/20"
                          : "text-slate-300"
                      }`}
                    >
                      {comp.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competitionData.features.map((feat, idx) => (
                  <tr
                    key={feat.name}
                    className="border-b border-slate-900/60 hover:bg-slate-950/20 transition-colors"
                  >
                    <td className="p-6 text-xs sm:text-sm font-semibold text-white">
                      {feat.name}
                    </td>
                    {feat.values.map((val, cIdx) => {
                      const competitor = competitionData.competitors[cIdx];
                      return (
                        <td
                          key={cIdx}
                          className={`p-6 text-center border-l border-r ${
                            competitor.isUs
                              ? "bg-brand-purple/5 border-brand-purple/10"
                              : "border-slate-900/40"
                          }`}
                        >
                          <div className="flex justify-center items-center">
                            {val ? (
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${competitor.isUs ? "bg-brand-cyan/15 text-brand-cyan" : "bg-emerald-950 text-emerald-400"}`}>
                                <Check className="w-4 h-4" />
                              </div>
                            ) : (
                              <Minus className="w-4 h-4 text-slate-700" />
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedWrapper>
      </Container>
    </section>
  );
}
