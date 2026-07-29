// src/components/common/LiveActivity.jsx
"use client";
import React, { useState, useEffect } from "react";
import { Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveActivity() {
  const activities = [
    { text: "Someone in Dhaka ordered Kacchi Biryani from Chef Nasrin", icon: "🔥" },
    { text: "Chef Lipika in Chittagong added a new dish: Shorishe Murgi", icon: "🥘" },
    { text: "Customer Shifat rated Chef Nasrin 5-stars for Tehari", icon: "⭐" },
    { text: "Rider Fahim is delivering an order from Chef Karim (Sylhet)", icon: "🛵" },
    { text: "Someone in Khulna ordered Mustard Hilsa from Chef Lipika", icon: "🐟" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % activities.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const currentActivity = activities[index];

  return (
    <div className="fixed bottom-6 left-6 z-50 pointer-events-none hidden sm:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="glass-card px-5 py-3 rounded-full flex items-center gap-3 border border-white/5 shadow-lg max-w-sm pointer-events-auto hover:bg-slate-950/80 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm shrink-0">
            {currentActivity.icon}
          </div>
          <p className="text-[11px] font-semibold text-slate-300 leading-snug">
            {currentActivity.text}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
