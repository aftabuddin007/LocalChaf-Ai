// src/components/home/Business.jsx
"use client";
import React, { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { businessData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import Button from "@/components/common/Button";

export default function Business() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  return (
    <section id="business" className="py-20 bg-brand-dark/95 relative">
      {/* Background glow highlights */}
      <div className="absolute bottom-1/2 left-1/4 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Pricing Plans"
          title={businessData.title}
          subtitle={businessData.subtitle}
        />

        {/* Monthly/Yearly Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-semibold transition-all ${billingCycle === "monthly" ? "text-white" : "text-slate-500"}`}>
            Billed Monthly
          </span>
          <button
            onClick={() => setBillingCycle(prev => prev === "monthly" ? "yearly" : "monthly")}
            className="w-14 h-8 bg-slate-900 border border-slate-800 rounded-full p-1 relative transition-colors cursor-pointer"
          >
            <motion.div
              layout
              className="w-5 h-5 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full"
              animate={{ x: billingCycle === "monthly" ? 0 : 22 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm font-semibold transition-all flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-white" : "text-slate-500"}`}>
            Billed Annually
            <span className="text-[10px] text-brand-cyan bg-brand-cyan/15 px-2 py-0.5 rounded-full font-bold">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {businessData.plans.map((plan, i) => {
            const isCustom = typeof plan.price[billingCycle] === "string";
            const price = plan.price[billingCycle];

            return (
              <AnimatedWrapper
                key={plan.name}
                delay={i * 0.1}
                variant="fadeUp"
                className={`glass-card p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between ${
                  plan.isPopular
                    ? "border-brand-purple/50 ring-2 ring-brand-purple/20 neon-glow-purple"
                    : "border-slate-800/80"
                }`}
              >
                {/* Popular badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 px-4 py-1.5 bg-brand-purple text-[10px] font-extrabold text-white uppercase tracking-widest rounded-bl-2xl">
                    Most Popular
                  </div>
                )}

                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-extrabold text-white">
                      {!isCustom && "$"}
                      {price}
                    </span>
                    {!isCustom && (
                      <span className="text-slate-500 text-sm font-semibold">
                        /student/mo
                      </span>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8 border-t border-slate-900 pt-6">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={plan.isPopular ? "primary" : "outline"}
                  size="md"
                  className="w-full mt-auto"
                >
                  {plan.cta}
                </Button>
              </AnimatedWrapper>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
