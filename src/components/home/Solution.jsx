// src/components/home/Solution.jsx
"use client";
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { solutionData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

export default function Solution() {
  const [activeTab, setActiveTab] = useState(solutionData.tabs[0].id);
  const currentTab = solutionData.tabs.find(tab => tab.id === activeTab) || solutionData.tabs[0];

  return (
    <section id="solution" className="py-20 bg-brand-dark/95 relative">
      {/* Background radial glow */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Our Solution"
          title={solutionData.title}
          subtitle={solutionData.subtitle}
        />

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {solutionData.tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSolutionTab"
                    className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 to-brand-cyan/20 border border-brand-purple/35 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl relative overflow-hidden">
          {/* Subtle top edge border gradient */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {currentTab.title}
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                  {currentTab.description}
                </p>

                <ul className="space-y-4">
                  {currentTab.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decorative Graphic/Mockup Frame */}
              <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center p-6 neon-glow-purple">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 to-brand-cyan/5 rounded-2xl pointer-events-none" />
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-brand-dark/80 border border-slate-700/60 flex items-center justify-center mx-auto mb-4 shadow-xl">
                    <span className="text-lg font-bold text-brand-purple">AI</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1">
                    {currentTab.label}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Live Platform Preview Mode
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
