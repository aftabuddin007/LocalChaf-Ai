// src/components/home/FoodCarousel.jsx
"use client";
import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";

const foodItems = [
  {
    name: "Kacchi Biryani",
    img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Nasrin",
    rating: "4.9",
    price: "৳ 280",
    tag: "🔥 Bestseller"
  },
  {
    name: "Chicken Biryani",
    img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Karim",
    rating: "4.8",
    price: "৳ 220",
    tag: "🤖 AI Pick"
  },
  {
    name: "Gourmet Burger",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Karim",
    rating: "4.7",
    price: "৳ 250",
    tag: "⚡ Fast"
  },
  {
    name: "Neapolitan Pizza",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Lipika",
    rating: "4.9",
    price: "৳ 320",
    tag: "🌟 Premium"
  },
  {
    name: "Thai Green Curry",
    img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Nasrin",
    rating: "4.8",
    price: "৳ 190",
    tag: "🥗 Healthy"
  },
  {
    name: "Bengali Fish Meal",
    img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Lipika",
    rating: "4.9",
    price: "৳ 210",
    tag: "🇧🇩 Local Fav"
  },
  {
    name: "Traditional Sweets",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Karim",
    rating: "4.8",
    price: "৳ 150",
    tag: "🍮 Dessert"
  },
  {
    name: "Fresh Avocado Salad",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Lipika",
    rating: "4.7",
    price: "৳ 180",
    tag: "💚 Low Calorie"
  },
  {
    name: "Mustard Hilsa",
    img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Nasrin",
    rating: "5.0",
    price: "৳ 350",
    tag: "👑 Signature"
  },
  {
    name: "Lamb Tehari",
    img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
    chef: "Chef Karim",
    rating: "4.8",
    price: "৳ 240",
    tag: "🏆 Top Rated"
  },
];

const rowOneItems = [...foodItems, ...foodItems];
const rowTwoItems = [...foodItems.slice(4), ...foodItems.slice(0, 4), ...foodItems.slice(4), ...foodItems.slice(0, 4)];

function FoodCard({ item }) {
  return (
    <div className="w-52 h-72 sm:w-60 sm:h-80 rounded-3xl overflow-hidden relative border border-white/5 shadow-2xl shrink-0 group cursor-pointer">
      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={item.img}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 208px, 240px"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
      </div>
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

      {/* Tag badge */}
      <div className="absolute top-4 left-4">
        <span className="text-[9px] font-bold text-white bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
          {item.tag}
        </span>
      </div>

      {/* Text overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-[10px] font-bold text-amber-400">{item.rating}</span>
        </div>
        <h4 className="text-sm sm:text-base font-extrabold text-white mb-1">
          {item.name}
        </h4>
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-slate-400">by {item.chef}</p>
          <span className="text-[11px] font-bold text-brand-cyan">{item.price}</span>
        </div>
      </div>
    </div>
  );
}

export default function FoodCarousel() {
  return (
    <section className="py-14 bg-brand-dark/95 border-y border-slate-900 overflow-hidden relative">
      <style>{`
        @keyframes marquee-ltr {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-rtl {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-ltr {
          display: flex;
          width: max-content;
          animation: marquee-ltr 35s linear infinite;
        }
        .animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: marquee-rtl 38s linear infinite;
        }
        .animate-marquee-ltr:hover,
        .animate-marquee-rtl:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Vignette gradients */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />

      {/* Section Label */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          🍽️ Real Food From Real Home Chefs
        </span>
      </div>

      {/* Row 1 — Left to right */}
      <div className="relative mb-5">
        <div className="animate-marquee-ltr gap-5">
          {rowOneItems.map((item, idx) => (
            <div key={idx} className="mr-5">
              <FoodCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — Right to left */}
      <div className="relative">
        <div className="animate-marquee-rtl gap-5">
          {rowTwoItems.map((item, idx) => (
            <div key={idx} className="mr-5">
              <FoodCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
