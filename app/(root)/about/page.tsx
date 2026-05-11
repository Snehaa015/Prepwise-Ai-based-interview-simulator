"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "motion/react";
import { Code2, Cpu, Globe2, GraduationCap, Layers, Sparkles } from "lucide-react";

import { GlowCard } from "@/components/ui/spotlight-card";

import { ScrollReveal } from "@/components/ScrollReveal";

const AboutPage = () => {
  const techStack = [
    {
      name: "Next.js 15",
      icon: <Layers className="text-[#B066FE]" size={24} />,
      desc: "React framework for production-grade web applications.",
      color: "purple" as const
    },
    {
      name: "Tailwind CSS",
      icon: <Cpu className="text-[#FF8E7D]" size={24} />,
      desc: "Utility-first CSS for high-fidelity, responsive designs.",
      color: "orange" as const
    },
    {
      name: "Vapi AI",
      icon: <Sparkles className="text-[#3ca2fa]" size={24} />,
      desc: "Conversational AI for real-time human-like interviewers.",
      color: "blue" as const
    },
    {
      name: "Firebase",
      icon: <Globe2 className="text-yellow-500" size={24} />,
      desc: "Backend services for authentication and data persistence.",
      color: "blue" as const
    },
  ];

  return (
    <div className="flex flex-col gap-24 pt-40 pb-12 mx-auto max-w-[1440px] px-6 sm:px-10 optimize-scrolling">
      {/* Hero Section */}
      <ScrollReveal direction="up" className="relative flex flex-col items-center text-center px-6">
        <div className="max-w-4xl space-y-8">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-foreground dark:text-white leading-[0.9] balance">
            Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B066FE] to-[#FF8E7D]">Theory & Practice</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/50 dark:text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
            PrepWise is a state-of-the-art interview simulation platform designed to help candidates master their narrative through AI-driven behavioral analysis.
          </p>
        </div>
      </ScrollReveal>

      {/* Mission Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4">
        <ScrollReveal direction="left" className="w-full">
          <GlowCard 
            glowColor="purple" 
            customSize={true}
            className="dimension-card p-12 relative overflow-hidden group !h-fit transition-all duration-500 ease-out"
          >
            <h2 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter mb-6 relative z-10">Our Mission</h2>
            <p className="text-foreground/60 dark:text-white/60 leading-relaxed font-medium relative z-10">
              In the modern job market, technical skills are only half the battle. PrepWise was born from the need for a safe, high-fidelity environment where users can practice communication, body language, and problem-solving in real-time.
              <br /><br />
              Our goal is to democratize elite interview coaching by making an advanced AI mentor accessible to every student and professional.
            </p>
          </GlowCard>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-6">
          {techStack.map((tech, index) => (
            <ScrollReveal key={tech.name} direction="right" delay={index * 0.1}>
              <GlowCard 
                glowColor={tech.color}
                customSize={true}
                className="dimension-card p-8 flex flex-col gap-4 border-foreground/5 dark:border-white/5 bg-background dark:bg-white/[0.02] !h-fit group transition-all duration-500 ease-out"
              >
                <div className="size-12 rounded-xl bg-foreground/5 dark:bg-white/5 border border-foreground/10 dark:border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <h3 className="text-foreground dark:text-white font-bold tracking-tight">{tech.name}</h3>
                <p className="text-foreground/30 dark:text-white/30 text-[11px] leading-relaxed">{tech.desc}</p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* College Context Section */}
      <ScrollReveal direction="up" className="px-4">
        <GlowCard 
          glowColor="blue"
          customSize={true}
          className="dimension-card p-16 text-center relative overflow-hidden !h-fit"
        >
          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <Code2 size={48} className="mx-auto text-primary-200 opacity-50" />
             <h2 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter">Academic Vision</h2>
            <p className="text-foreground/60 dark:text-white/60 text-lg leading-relaxed font-medium">
              Developed as a graduation project, PrepWise explores the intersection of <span className="text-foreground dark:text-white">Natural Language Processing (NLP)</span> and <span className="text-foreground dark:text-white">Real-time Conversational AI</span>. 
              It leverages distributed backend systems and edge-optimized frontend architectures to deliver a seamless user experience.
            </p>
            <div className="pt-8 border-t border-foreground/5 dark:border-white/5 flex flex-wrap justify-center gap-12 grayscale opacity-40">
              <span className="text-xs font-bold tracking-widest text-foreground dark:text-white uppercase">University Approved</span>
              <span className="text-xs font-bold tracking-widest text-foreground dark:text-white uppercase">AI Integration</span>
              <span className="text-xs font-bold tracking-widest text-foreground dark:text-white uppercase">Fullstack Architecture</span>
            </div>
          </div>
        </GlowCard>
      </ScrollReveal>
    </div>
  );
};

export default AboutPage;
