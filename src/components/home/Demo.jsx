// src/components/home/Demo.jsx
"use client";
import React, { useState } from "react";
import { Play, Users, MessageSquare, Award, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { demoTabs } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

export default function Demo() {
  const [activeTab, setActiveTab] = useState("customer");
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Hello! I'm your LocalChef AI assistant. Based on your profile and dietary preferences, what are you craving today?" },
    { sender: "student", text: "I would love a healthy homemade beef curry option from Chittagong chefs." },
    { sender: "ai", text: "I recommend Chef Lipika's Low-Oil Beef Bhuna. Prepared with authentic spices and zero artificial colors. It matches your diet profile with 95% accuracy!" }
  ]);
  const [inputVal, setInputVal] = useState("");

  const sendMsg = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const newMsg = { sender: "student", text: inputVal };
    setChatMessages(prev => [...prev, newMsg]);
    setInputVal("");

    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        sender: "ai",
        text: "Excellent choice! That item is cooked fresh upon order confirmation. Delivery is estimated within 45 minutes by our partner logistics."
      }]);
    }, 1000);
  };

  return (
    <section id="demo" className="py-20 bg-brand-dark relative">
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Product Tour"
          title="See the Platform in Action"
          subtitle="Interact with our mock simulator to explore the virtual space, custom AI food recommender integrations, and real-time dashboard analytics."
        />

        {/* Tab triggers */}
        <div className="flex border-b border-slate-900 mb-8 max-w-md mx-auto">
          {demoTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 pb-3 text-sm font-semibold transition-all relative cursor-pointer ${
                activeTab === tab.id ? "text-white" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeDemoBorder"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-purple to-brand-cyan"
                />
              )}
            </button>
          ))}
        </div>

        {/* Demo Box Container */}
        <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          {/* Header Bar */}
          <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="text-xs text-slate-500 bg-slate-900 px-4 py-1.5 rounded-full font-mono">
              localchef.ai/discover-dhaka
            </div>
            <div className="w-16" />
          </div>

          <div className="p-6 md:p-8 min-h-[400px] bg-slate-950/20">
            <AnimatePresence mode="wait">
              {activeTab === "customer" && (
                <motion.div
                  key="customer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >
                  {/* Classroom Stage - 2 Columns */}
                  <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 min-h-[300px] flex flex-col justify-between">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800/40">
                      <span className="text-xs font-semibold text-slate-300">Intelligent Discovery Feed</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full font-medium">Platform Online</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center mb-4">
                        <Play className="w-5 h-5 text-brand-purple fill-brand-purple" />
                      </div>
                      <h4 className="text-sm font-semibold text-white mb-2">LocalChef AI Discovery</h4>
                      <p className="text-xs text-slate-500 max-w-sm">
                        Discover freshly cooked homemade meals, customize ingredients, and track real-time delivery in your local area.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/40 flex items-center justify-between text-xs text-slate-500">
                      <span>10,000+ Onboarded Chefs</span>
                      <span>Active Hub: Dhaka Metro</span>
                    </div>
                  </div>

                  {/* Sidebar Students Feed */}
                  <div className="space-y-4">
                    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center font-bold text-brand-cyan text-xs">CL</div>
                      <div>
                        <h5 className="text-xs font-semibold text-white">Chef Lipika</h5>
                        <span className="text-[10px] text-slate-400">Top Rated (Biryani Specialist)</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center font-bold text-brand-purple text-xs">CN</div>
                      <div>
                        <h5 className="text-xs font-semibold text-white">Chef Nasrin</h5>
                        <span className="text-[10px] text-emerald-400">Cooking (Tehari Specialist)</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-400 text-xs">CK</div>
                      <div>
                        <h5 className="text-xs font-semibold text-white">Chef Karim</h5>
                        <span className="text-[10px] text-emerald-400">Online (Dessert Specialist)</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl text-center">
                    <Users className="w-6 h-6 text-brand-cyan mx-auto mb-3" />
                    <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Customer Retention</span>
                    <span className="text-2xl font-bold text-white">96.8%</span>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl text-center">
                    <Award className="w-6 h-6 text-brand-purple mx-auto mb-3" />
                    <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Avg. Prep Time</span>
                    <span className="text-2xl font-bold text-white">28 Mins</span>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl text-center">
                    <MessageSquare className="w-6 h-6 text-indigo-400 mx-auto mb-3" />
                    <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Weekly Kitchen Revenue</span>
                    <span className="text-2xl font-bold text-white">৳ 94,100</span>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl text-center">
                    <Users className="w-6 h-6 text-teal-400 mx-auto mb-3" />
                    <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">AI Accuracy Score</span>
                    <span className="text-2xl font-bold text-white">95.0%</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "recommendation" && (
                <motion.div
                  key="recommendation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="max-w-xl mx-auto flex flex-col justify-between border border-slate-800/80 bg-slate-900/30 rounded-2xl p-6 min-h-[350px]"
                >
                  <div className="space-y-4 max-h-[220px] overflow-y-auto mb-4 scrollbar">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col max-w-[85%] ${
                          msg.sender === "ai" ? "mr-auto" : "ml-auto items-end"
                        }`}
                      >
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">
                          {msg.sender === "ai" ? "AI Assistant" : "You (Customer)"}
                        </span>
                        <div
                          className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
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
                      placeholder="Ask LocalChef AI about spicy curry or dietary preferences..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-purple"
                    />
                    <button
                      type="submit"
                      className="bg-brand-purple hover:bg-brand-purple/95 px-5 py-3 rounded-xl text-xs font-semibold text-white tracking-wide transition-all active:scale-95 cursor-pointer"
                    >
                      Send
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
