// src/components/home/CTA.jsx
"use client";
import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import Container from "@/components/common/Container";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import Button from "@/components/common/Button";

export default function CTA() {
  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Absolute glow grids */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-purple/10 rounded-full blur-[140px] pointer-events-none" />

      <Container>
        <AnimatedWrapper variant="zoomIn" className="w-full">
          <div className="relative glass-card p-8 sm:p-16 rounded-3xl text-center overflow-hidden border border-brand-purple/30 bg-gradient-to-tr from-brand-purple/5 via-slate-900/60 to-brand-cyan/5">
            {/* Background elements */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full border border-white/5 bg-white/5 pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full border border-white/5 bg-white/5 pointer-events-none" />

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mx-auto mb-6">
              Ready to Empower Your Local Kitchen?
            </h2>
            
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-10">
              Join thousands of home chefs, local kitchens, and food lovers scaling their culinary businesses and discovering homemade meals with LocalChef AI. Get started today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2">
                <MessageSquare className="w-4 h-4 text-brand-cyan" />
                Contact Sales
              </Button>
            </div>

            <span className="block text-slate-500 text-xs mt-6">
              No credit card required. 14-day free trial on all Pro features.
            </span>
          </div>
        </AnimatedWrapper>
      </Container>
    </section>
  );
}
