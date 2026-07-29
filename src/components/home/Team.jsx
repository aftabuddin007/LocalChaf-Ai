// src/components/home/Team.jsx
"use client";
import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { teamData } from "@/data/data";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";

export default function Team() {
  return (
    <section id="team" className="py-20 bg-brand-dark relative">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        <SectionTitle
          badge="Our Leadership"
          title={teamData.title}
          subtitle={teamData.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.members.map((member, i) => (
            <AnimatedWrapper
              key={member.name}
              delay={i * 0.1}
              variant="fadeUp"
              className="glass-card glass-card-hover p-6 rounded-3xl flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Avatar block with initial text and gradient ring */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan p-[2px] mb-6 shadow-lg shadow-brand-purple/10">
                <div className="w-full h-full rounded-full bg-brand-dark flex items-center justify-center font-bold text-white text-lg">
                  {member.avatar}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">
                {member.name}
              </h3>
              <span className="text-xs font-semibold text-brand-cyan uppercase tracking-wider mb-4">
                {member.role}
              </span>
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Social icons */}
              <div className="flex gap-4 mt-auto">
                <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full text-slate-400 transition-colors">
                  <FaTwitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full text-slate-400 transition-colors">
                  <FaGithub className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full text-slate-400 transition-colors">
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
