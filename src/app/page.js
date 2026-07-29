// src/app/page.js
import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import FoodCarousel from "@/components/home/FoodCarousel";
import Problem from "@/components/home/Problem";
import Solution from "@/components/home/Solution";
import Market from "@/components/home/Market";
import Technology from "@/components/home/Technology";
import Demo from "@/components/home/Demo";
import Business from "@/components/home/Business";
import Competition from "@/components/home/Competition";
import Roadmap from "@/components/home/Roadmap";
import Team from "@/components/home/Team";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FoodCarousel />
        <Problem />
        <Solution />
        <Market />
        <Technology />
        <Demo />
        <Business />
        <Competition />
        <Roadmap />
        <Team />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

