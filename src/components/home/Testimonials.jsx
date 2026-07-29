// src/components/home/Testimonials.jsx
"use client";
import React from "react";
import { Star } from "lucide-react";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Tanzim Rahman",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      review: "LocalChef AI has completely changed my lunch routine. The Kacchi Biryani from Chef Nasrin is better than any commercial restaurant in Dhaka! The AI recommendation was spot-on.",
      food: "Kacchi Biryani",
      chef: "Chef Nasrin",
      rating: 5
    },
    {
      name: "Sadia Sultana",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      review: "Being health-conscious, finding low-oil homemade Bengali meals was extremely tough. Chef Lipika's preparations are fantastic, and the AI nutrition analysis tells me exactly what I'm eating.",
      food: "Bengali Fish Meal",
      chef: "Chef Lipika",
      rating: 5
    },
    {
      name: "Zunaid Ahmed",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      review: "Highly recommend the desserts here! Ordered for a small family gathering. Prompt delivery, excellent hygiene, and extremely fresh. It feels so good supporting talented local home cooks.",
      food: "Traditional Sweets",
      chef: "Chef Karim",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-brand-dark/95 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Social Proof"
          title="Loved by Foodies Across Bangladesh"
          subtitle="Read real reviews from customers who enjoy authentic homemade meals curated and matching their diets."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <AnimatedWrapper
              key={test.name}
              delay={i * 0.1}
              variant="fadeUp"
              className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Star ratings */}
              <div className="flex gap-1 mb-4">
                {[...Array(test.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                "{test.review}"
              </p>

              {/* Customer Info row */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-900/60 mt-auto">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    {test.name}
                  </h4>
                  <span className="text-[10px] text-slate-500">
                    Ordered <span className="text-brand-cyan font-semibold">{test.food}</span> from {test.chef}
                  </span>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
