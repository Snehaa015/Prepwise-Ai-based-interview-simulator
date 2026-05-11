"use client";

import React from "react";
import { motion } from "motion/react";
import { 
  Key, 
  Settings2, 
  Mic2, 
  BarChart3, 
  ShieldCheck, 
  MessagesSquare,
  HelpCircle,
  Lightbulb
} from "lucide-react";

import { GlowCard } from "@/components/ui/spotlight-card";
import { ScrollReveal } from "@/components/ScrollReveal";

const DocsPage = () => {
  const sections = [
    {
      title: "1. Authentication",
      icon: <Key className="text-[#B066FE]" />,
      content: "Start by creating your professional profile. We use secure authentication to protect your session history and interview analytics. Once logged in, you can see your 'Growth Matrix' and past performance data.",
      details: ["Google/Email Login", "Neural Port Identity", "Auto-save Progress"],
      color: "purple" as const
    },
    {
      title: "2. Role Configuration",
      icon: <Settings2 className="text-[#FF8E7D]" />,
      content: "Select your target role from our categorized tracks (e.g., Software Engineer, Product Manager). Each track is fine-tuned with role-specific behavioral cues and technical depth requirements.",
      details: ["Role-based Prompts", "Difficulty Scaling", "Trait focus"],
      color: "orange" as const
    },
    {
      title: "3. Voice Session",
      icon: <Mic2 className="text-[#3ca2fa]" />,
      content: "Enter the 'Dimension'—our high-fidelity voice arena. You will interact with an AI interviewer in real-time. Ensure your microphone permissions are granted for a seamless conversational experience.",
      details: ["Low Latency Voice", "Natural Turn-taking", "Ambient Silence Detection"],
      color: "blue" as const
    },
    {
      title: "4. Feedback Analysis",
      icon: <BarChart3 className="text-success-100" />,
      content: "Immediately after each session, our AI generates a 'Feedback Matrix'. This includes scoring on clarity, sentiment, technical accuracy, and tailored suggestions for improvement.",
      details: ["Clarity Score", "Sentiment Analysis", "Transcribed Logs"],
      color: "green" as const
    }
  ];

  return (
    <div className="flex flex-col gap-24 pt-40 pb-12 px-6 sm:px-10 max-w-[1440px] mx-auto optimize-scrolling">
      {/* Header */}
      <ScrollReveal direction="up" className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground dark:text-white">Platform <span className="opacity-20 italic">Documentation</span></h1>
        <p className="text-foreground/40 dark:text-white/40 font-medium max-w-xl mx-auto">Master the interface and maximize your preparation effectiveness with our comprehensive guide.</p>
      </ScrollReveal>

      {/* Guide Matrix */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section, index) => (
          <ScrollReveal 
            key={section.title} 
            direction={index % 2 === 0 ? "left" : "right"}
            delay={index * 0.1}
          >
            <GlowCard 
              glowColor={section.color}
              customSize={true}
              className="dimension-card p-10 group relative !h-fit"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="size-12 rounded-xl bg-foreground/5 dark:bg-white/5 border border-foreground/10 dark:border-white/10 flex items-center justify-center group-hover:bg-foreground/10 dark:group-hover:bg-white/10 transition-all">
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground dark:text-white tracking-tight">{section.title}</h3>
              </div>
              <p className="text-foreground/50 dark:text-white/50 text-sm leading-relaxed mb-8 font-medium italic">
                "{section.content}"
              </p>
              <div className="flex flex-wrap gap-2">
                {section.details.map((detail) => (
                  <span key={detail} className="px-3 py-1 rounded-full bg-foreground/5 dark:bg-white/5 border border-foreground/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-foreground/30 dark:text-white/30 group-hover:border-foreground/10 dark:group-hover:border-white/10 transition-all">
                    {detail}
                  </span>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        ))}
      </section>

      {/* Technical FAQ */}
      <section className="space-y-12">
        <ScrollReveal direction="left" className="flex items-center gap-4">
          <HelpCircle className="text-primary-200" size={32} />
          <h2 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter">Common Inquiries</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6">
          {[
            { 
              q: "Why is the microphone not being detected?", 
              a: "Ensure you have granted microphone permissions in your browser. Look for the lock icon in your address bar to verify site settings.",
              icon: <ShieldCheck size={18} />,
              color: "blue" as const
            },
            { 
              q: "How does the AI provide feedback?", 
              a: "We use Large Language Models (LLMs) to analyze transcripts for professional tone, technical completeness, and confidence markers.",
              icon: <Lightbulb size={18} />,
              color: "purple" as const
            },
            { 
              q: "Can I simulate different interview stress levels?", 
              a: "Yes, by choosing different role difficulty levels, the AI interviewer will adjust its probing depth and conversational aggressiveness.",
              icon: <MessagesSquare size={18} />,
              color: "orange" as const
            }
          ].map((faq, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.1}>
              <GlowCard 
                glowColor={faq.color}
                customSize={true}
                className="p-8 rounded-[1.5rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all !h-fit"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-primary-200 opacity-40">{faq.icon}</div>
                  <div>
                    <h4 className="text-foreground dark:text-white font-bold mb-2 tracking-tight">{faq.q}</h4>
                    <p className="text-foreground/40 dark:text-white/40 text-sm font-medium leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Footer Support Hub Callout */}
      <ScrollReveal direction="up" className="w-full">
        <GlowCard 
          glowColor="blue"
          customSize={true}
          className="dimension-card p-12 text-center border-primary-200/10 bg-primary-200/[0.02] !h-fit"
        >
          <h3 className="text-foreground dark:text-white font-bold mb-4">Need further technical assistance?</h3>
          <p className="text-foreground/40 dark:text-white/40 text-sm mb-8">Reach out to our college support team at <span className="text-primary-200">prepwise@gmail.com</span> for project-specific queries.</p>
          <button className="px-8 py-3 rounded-xl bg-foreground/5 dark:bg-white/5 border border-foreground/10 dark:border-white/10 text-foreground dark:text-white font-bold text-xs uppercase tracking-widest hover:bg-foreground/10 dark:hover:bg-white/10 transition-all">
            Contact Support Hub
          </button>
        </GlowCard>
      </ScrollReveal>
    </div>
  );
};

export default DocsPage;
