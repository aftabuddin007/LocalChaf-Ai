// src/components/layout/Footer.jsx
"use client";
import React, { useState } from "react";
import { ChefHat, Send } from "lucide-react";
import { footerData } from "@/data/data";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thank you for subscribing! Welcome aboard.");
    setEmail("");
  };

  return (
    <footer className="relative border-t border-slate-900 bg-black/60 pt-20 pb-10">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-cyan flex items-center justify-center">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                LocalChef<span className="text-brand-cyan font-normal"> AI</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-8 max-w-sm">
              {footerData.description}
            </p>
            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="max-w-sm">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Subscribe to our newsletter
              </h4>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-full px-5 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 p-2 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full hover:brightness-110 transition-transform active:scale-95 text-white cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Quick Links Column */}
          {footerData.links.map((column) => (
            <div key={column.title} className="flex flex-col">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-6">
                {column.title}
              </h3>
              <ul className="space-y-4">
                {column.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} LocalChef AI, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Twitter</a>
            <a href="#" className="hover:text-slate-300">GitHub</a>
            <a href="#" className="hover:text-slate-300">Discord</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
