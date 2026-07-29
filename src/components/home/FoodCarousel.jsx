// src/components/home/FoodCarousel.jsx
"use client";
import React from "react";

export default function FoodCarousel() {
  const foodItems = [
    {
      name: "Kacchi Biryani",
      img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Nasrin",
      rating: "4.9"
    },
    {
      name: "Chicken Biryani",
      img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Nasrin",
      rating: "4.8"
    },
    {
      name: "Gourmet Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Karim",
      rating: "4.7"
    },
    {
      name: "Neapolitan Pizza",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Karim",
      rating: "4.9"
    },
    {
      name: "Thai Green Curry",
      img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Nasrin",
      rating: "4.8"
    },
    {
      name: "Bengali Rice & Fish",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Lipika",
      rating: "4.9"
    },
    {
      name: "Traditional Sweets",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Karim",
      rating: "4.8"
    },
    {
      name: "Fresh Avocado Salad",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      chef: "Chef Lipika",
      rating: "4.7"
    }
  ];

  // Duplicate items array for seamless infinite scroll loop
  const listItems = [...foodItems, ...foodItems];

  return (
    <section className="py-12 bg-brand-dark/95 border-y border-slate-900 overflow-hidden relative">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Left/Right Vignette gradients for premium blending */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />

      <div className="relative">
        <div className="animate-marquee gap-6">
          {listItems.map((item, idx) => (
            <div
              key={idx}
              className="w-56 h-72 sm:w-64 sm:h-80 rounded-3xl overflow-hidden relative border border-white/5 shadow-xl shrink-0 group cursor-pointer"
            >
              {/* Image Background */}
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

              {/* Text Card overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col justify-end">
                <span className="text-[10px] font-bold text-brand-cyan bg-brand-cyan/15 px-2 py-0.5 rounded-full w-max mb-2">
                  ⭐ {item.rating} Rating
                </span>
                <h4 className="text-sm sm:text-base font-extrabold text-white mb-0.5">
                  {item.name}
                </h4>
                <p className="text-[11px] text-slate-400">
                  by {item.chef}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
