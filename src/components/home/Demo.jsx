// src/components/home/Demo.jsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Play, Users, TrendingUp, Award, MessageSquare, ShoppingBag, BarChart2, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

const demoTabs = [
  { id: "customer", label: "Customer Feed" },
  { id: "recommendation", label: "AI Recommendation" },
  { id: "dashboard", label: "Chef Dashboard" },
  { id: "admin", label: "Admin Overview" },
];

export default function Demo() {
  const [activeTab, setActiveTab] = useState("customer");
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Hello! I'm your LocalChef AI assistant. Based on your profile and dietary preferences, what are you craving today?" },
    { sender: "user", text: "I'd love a healthy homemade beef curry from a Chittagong chef." },
    { sender: "ai", text: "I recommend Chef Lipika's Low-Oil Beef Bhuna — prepared with authentic spices, zero artificial colors. Matches your diet profile with 95% accuracy! Delivery in ~35 mins. 🍛" }
  ]);
  const [inputVal, setInputVal] = useState("");

  const sendMsg = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const newMsg = { sender: "user", text: inputVal };
    setChatMessages(prev => [...prev, newMsg]);
    setInputVal("");

    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        sender: "ai",
        text: "Excellent choice! That item is cooked fresh upon order confirmation. Delivery estimated within 40 minutes by our partner logistics. Shall I place the order?"
      }]);
    }, 900);
  };

  return (
    <section id="demo" className="py-20 bg-brand-dark relative">
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Product Tour"
          title="See the Platform in Action"
          subtitle="Interact with our live simulator to explore the customer discovery feed, AI food recommender, chef business dashboard, and admin analytics."
        />

        {/* Tab triggers */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {demoTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full transition-all relative cursor-pointer ${
                activeTab === tab.id
                  ? "text-white bg-gradient-to-r from-brand-purple/30 to-brand-cyan/20 border border-brand-purple/40"
                  : "text-slate-500 hover:text-slate-300 border border-transparent hover:border-slate-800"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeDemoBorder"
                  className="absolute inset-0 rounded-full border border-brand-purple/50"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Demo Box Container */}
        <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          {/* Browser Header Bar */}
          <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="text-xs text-slate-500 bg-slate-900 px-4 py-1.5 rounded-full font-mono">
              localchef.ai/
              {activeTab === "customer" ? "discover-dhaka" :
               activeTab === "recommendation" ? "ai-recommend" :
               activeTab === "dashboard" ? "chef/dashboard" : "admin/overview"}
            </div>
            <div className="w-16" />
          </div>

          <div className="p-6 md:p-8 min-h-[440px] bg-slate-950/20">
            <AnimatePresence mode="wait">

              {/* ── CUSTOMER FEED ── */}
              {activeTab === "customer" && (
                <motion.div
                  key="customer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >
                  {/* Main Feed */}
                  <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800/40">
                      <span className="text-xs font-semibold text-slate-300">🤖 AI Curated Feed — Dhaka Metro</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full font-medium">● Live</span>
                    </div>
                    {[
                      { name: "Kacchi Biryani", chef: "Chef Nasrin", price: "৳ 280", time: "22 min", match: "98% AI Match", img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=300&q=80" },
                      { name: "Thai Green Curry", chef: "Chef Lipika", price: "৳ 190", time: "28 min", match: "94% AI Match", img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=300&q=80" },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center gap-4 bg-slate-800/30 rounded-xl p-3 hover:bg-slate-800/60 transition-colors group cursor-pointer">
                        <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0">
                          <Image src={item.img} alt={item.name} fill sizes="64px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-bold text-white">{item.name}</h5>
                          <p className="text-xs text-slate-400">by {item.chef}</p>
                          <span className="text-[9px] text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full font-bold mt-1 inline-block">{item.match}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-extrabold text-brand-cyan">{item.price}</p>
                          <p className="text-[10px] text-slate-500">{item.time}</p>
                          <button className="mt-1.5 text-[9px] bg-brand-purple/80 text-white px-2.5 py-1 rounded-full font-bold hover:bg-brand-purple transition-colors">
                            Order
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-slate-800/40 flex items-center justify-between text-xs text-slate-500">
                      <span>Showing 2 of 156 nearby options</span>
                      <span className="text-brand-cyan font-semibold cursor-pointer hover:underline">View all →</span>
                    </div>
                  </div>

                  {/* Chef Sidebar */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Active Chefs Near You</p>
                    {[
                      { name: "Chef Nasrin", spec: "Biryani Specialist", status: "Cooking Now", color: "cyan", init: "CN" },
                      { name: "Chef Lipika", spec: "Bengali Cuisine", status: "Taking Orders", color: "purple", init: "CL" },
                      { name: "Chef Karim", spec: "Dessert & Grill", status: "Online", color: "indigo", init: "CK" },
                    ].map((chef) => (
                      <div key={chef.name} className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 flex items-center gap-3 hover:border-slate-700 transition-colors cursor-pointer">
                        <div className={`w-10 h-10 rounded-full bg-${chef.color}-500/20 border border-${chef.color}-500/30 flex items-center justify-center font-bold text-${chef.color}-400 text-xs shrink-0`}>{chef.init}</div>
                        <div className="min-w-0">
                          <h5 className="text-xs font-semibold text-white">{chef.name}</h5>
                          <span className="text-[9px] text-slate-400">{chef.spec}</span>
                          <div className="flex items-center gap-1 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[9px] text-emerald-400">{chef.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── AI RECOMMENDATION ── */}
              {activeTab === "recommendation" && (
                <motion.div
                  key="recommendation"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="max-w-xl mx-auto flex flex-col justify-between border border-slate-800/80 bg-slate-900/30 rounded-2xl p-5 min-h-[380px]"
                >
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800/40">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan flex items-center justify-center">
                      <Cpu className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">LocalChef AI Recommender</p>
                      <span className="text-[9px] text-brand-cyan">● Powered by ML Engine</span>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-[240px] overflow-y-auto mb-4 scrollbar flex-1">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col max-w-[85%] ${
                          msg.sender === "ai" ? "mr-auto" : "ml-auto items-end"
                        }`}
                      >
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-bold">
                          {msg.sender === "ai" ? "🤖 AI Assistant" : "👤 You"}
                        </span>
                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            msg.sender === "ai"
                              ? "bg-slate-800/80 text-slate-200 border border-slate-700/40 rounded-tl-none"
                              : "bg-brand-purple text-white rounded-tr-none"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={sendMsg} className="flex gap-2">
                    <input
                      type="text"
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      placeholder="Ask for spicy curry, healthy meals, budget food..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-purple"
                    />
                    <button
                      type="submit"
                      className="bg-brand-purple hover:bg-brand-purple/95 px-4 py-2.5 rounded-xl text-xs font-semibold text-white transition-all active:scale-95 cursor-pointer"
                    >
                      Ask AI
                    </button>
                  </form>
                </motion.div>
              )}

              {/* ── CHEF DASHBOARD ── */}
              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { icon: <ShoppingBag className="w-5 h-5 text-brand-cyan" />, label: "Orders This Week", value: "₳ 94,100", sub: "+12% vs last week" },
                      { icon: <Users className="w-5 h-5 text-brand-purple" />, label: "Returning Customers", value: "96.8%", sub: "Retention rate" },
                      { icon: <Award className="w-5 h-5 text-amber-400" />, label: "Avg Prep Time", value: "28 Mins", sub: "Avg across all orders" },
                      { icon: <Cpu className="w-5 h-5 text-teal-400" />, label: "AI Accuracy", value: "95.0%", sub: "Recommendation score" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 mb-3">{stat.icon}<span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span></div>
                        <span className="block text-xl font-bold text-white">{stat.value}</span>
                        <span className="text-[9px] text-emerald-400 mt-1 block">{stat.sub}</span>
                      </div>
                    ))}
                  </div>

                  {/* Mini chart placeholder */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-300">Weekly Revenue Trend</span>
                      <span className="text-[10px] text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full">AI Forecast Active</span>
                    </div>
                    <div className="flex items-end gap-2 h-20">
                      {[40, 65, 50, 80, 70, 95, 88].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-purple/40 to-brand-cyan/40 border border-brand-purple/20 transition-all hover:opacity-100 opacity-80" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-600 mt-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <span key={d}>{d}</span>)}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── ADMIN OVERVIEW ── */}
              {activeTab === "admin" && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { icon: "👩‍🍳", label: "Total Active Chefs", value: "10,240", change: "+340 this month" },
                      { icon: "🛒", label: "Total Orders Processed", value: "2.1M", change: "+18.2% growth" },
                      { icon: "⭐", label: "Avg Platform Rating", value: "4.91 / 5", change: "Based on 50K reviews" },
                    ].map((item) => (
                      <div key={item.label} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center">
                        <span className="text-3xl mb-3 block">{item.icon}</span>
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">{item.label}</p>
                        <p className="text-2xl font-bold text-white">{item.value}</p>
                        <p className="text-[9px] text-emerald-400 mt-1">{item.change}</p>
                      </div>
                    ))}
                  </div>

                  {/* Regional breakdown */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5">
                    <p className="text-xs font-semibold text-slate-300 mb-4">🇧🇩 Regional Chef Distribution</p>
                    <div className="space-y-3">
                      {[
                        { city: "Dhaka", pct: 51, chefs: 5200 },
                        { city: "Chattogram", pct: 23, chefs: 2400 },
                        { city: "Sylhet", pct: 11, chefs: 1100 },
                        { city: "Khulna", pct: 8, chefs: 850 },
                        { city: "Rajshahi", pct: 4, chefs: 450 },
                      ].map((r) => (
                        <div key={r.city} className="flex items-center gap-3">
                          <span className="text-[10px] text-slate-400 w-20 shrink-0">{r.city}</span>
                          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${r.pct}%` }}
                              transition={{ duration: 1, delay: 0.2 }}
                              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full"
                            />
                          </div>
                          <span className="text-[10px] font-bold text-brand-cyan w-14 text-right shrink-0">{r.chefs.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
