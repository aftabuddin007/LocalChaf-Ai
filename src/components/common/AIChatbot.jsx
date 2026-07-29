// src/components/common/AIChatbot.jsx
"use client";
import React, { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi 👋 I'm LocalChef AI. How can I help?" }
  ]);
  const [inputVal, setInputVal] = useState("");

  const quickActions = [
    { label: "Recommend Food", reply: "I highly recommend Chef Nasrin's signature Kacchi Biryani or Chef Lipika's low-oil Bengali meals! Both match today's high-demand list." },
    { label: "Healthy Meals", reply: "Chef Lipika has prepared low-sodium Chicken Curry and boiled vegetables today. Perfect for health-conscious diners!" },
    { label: "Nearby Home Chefs", reply: "There are currently 14 home chefs online in your area. Chef Nasrin is closest (1.2 km away)." },
    { label: "Budget Meals", reply: "Chef Karim is serving home-cooked Tehari for just ৳120 today!" },
    { label: "Track Order", reply: "Your current order #3049 is being packaged by Chef Nasrin. Delivery partner is on the way. ETA: 12 mins." }
  ];

  const handleSend = (text, isUser = true) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text }]);
    
    // Simulate AI response based on text match
    const actionMatch = quickActions.find(action => action.label.toLowerCase() === text.toLowerCase());
    const replyText = actionMatch 
      ? actionMatch.reply 
      : "That sounds delicious! I'll query our active kitchens for the best homemade options matching that request.";

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "ai", text: replyText }]);
    }, 800);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    handleSend(inputVal);
    setInputVal("");
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-tr from-brand-purple to-brand-cyan rounded-full flex items-center justify-center text-white shadow-lg shadow-brand-purple/20 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <div className="relative">
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          {/* Animated dot indicator */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-brand-dark animate-pulse" />
          )}
        </div>
      </button>

      {/* Chat Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] sm:w-[380px] h-[500px] glass-card rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl border border-brand-purple/20"
          >
            {/* Header */}
            <div className="bg-slate-950/80 px-5 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">LocalChef AI</h3>
                  <span className="text-[10px] text-brand-cyan flex items-center gap-1 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping" />
                    Online Assistant
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Pane */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === "ai" ? "mr-auto" : "ml-auto items-end"
                  }`}
                >
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "ai"
                        ? "bg-white/5 text-slate-200 border border-white/5 rounded-tl-none"
                        : "bg-brand-purple text-white rounded-tr-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions Panel */}
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickActions.map((act) => (
                <button
                  key={act.label}
                  onClick={() => handleSend(act.label)}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-brand-purple rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  {act.label}
                </button>
              ))}
            </div>

            {/* Footer Input */}
            <form onSubmit={handleFormSubmit} className="p-4 border-t border-white/5 flex gap-2 bg-slate-950/40">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-purple"
              />
              <button
                type="submit"
                className="p-2.5 bg-brand-purple rounded-xl text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
