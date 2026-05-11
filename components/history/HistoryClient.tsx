"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3, Clock, PlayCircle, Star, Terminal, Zap, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlowCard } from "@/components/ui/spotlight-card";
import InterviewCard from "@/components/InterviewCard";
import { Button } from "@/components/ui/button";

interface HistoryClientProps {
  user: any;
  userInterviews: any[];
}

export default function HistoryClient({ user, userInterviews }: HistoryClientProps) {
  const hasInterviews = userInterviews && userInterviews.length > 0;
  
  // Calculate stats
  const totalSessions = userInterviews?.length || 0;
  const avgScore = totalSessions > 0
    ? Math.round(userInterviews.reduce((acc, curr) => acc + (curr.totalScore || 0), 0) / totalSessions) 
    : 0;
  const highestScore = totalSessions > 0
    ? Math.max(...userInterviews.map(i => i.totalScore || 0)) 
    : 0;

  return (
    <main className="flex flex-col gap-16 pt-36 pb-24 mx-auto max-w-[1440px] px-6 sm:px-10 optimize-scrolling">
      {/* Hero Section */}
      <section className="relative pt-12 flex flex-col items-center justify-center text-center px-6">
        <ScrollReveal direction="up" className="max-w-4xl space-y-8">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter text-foreground dark:text-white leading-[0.9] balance">
            Your professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B066FE] to-[#FF8E7D]">Evolution</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 dark:text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
            Trace your progress through the neural logs. Every session is a step toward mastery.
          </p>
        </ScrollReveal>
      </section>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-0">
        <ScrollReveal direction="left" delay={0.1}>
          <GlowCard 
            glowColor="purple" 
            customSize={true} 
            className="p-8 flex flex-col gap-6 !h-fit hover:-translate-y-1 transition-all duration-500 ease-out transform-gpu"
          >
            <div className="flex items-center justify-between">
              <div className="size-14 rounded-2xl bg-primary-200/10 dark:border dark:border-primary-200/20 flex items-center justify-center ring-1 ring-primary-200/10">
                <BarChart3 className="text-primary-200" size={24} />
              </div>
              <div className="text-right">
                <p className="text-foreground/20 dark:text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">Total Logged</p>
                <h3 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter tabular-nums">{totalSessions}</h3>
              </div>
            </div>
            <p className="text-[11px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-widest">Completed Interview Sessions</p>
          </GlowCard>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <GlowCard 
            glowColor="blue" 
            customSize={true} 
            className="p-8 flex flex-col gap-6 !h-fit hover:-translate-y-1 transition-all duration-500 ease-out transform-gpu"
          >
            <div className="flex items-center justify-between">
              <div className="size-14 rounded-2xl bg-[#3ca2fa1a] dark:border dark:border-[#3ca2fa33] flex items-center justify-center ring-1 ring-[#3ca2fa1a]">
                <Zap className="text-[#3ca2fa]" size={24} />
              </div>
              <div className="text-right">
                <p className="text-foreground/20 dark:text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">Mean Accuracy</p>
                <h3 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter tabular-nums">{avgScore}%</h3>
              </div>
            </div>
            <p className="text-[11px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-widest">Average Performance Matrix</p>
          </GlowCard>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.3}>
          <GlowCard 
            glowColor="green" 
            customSize={true} 
            className="p-8 flex flex-col gap-6 !h-fit hover:-translate-y-1 transition-all duration-500 ease-out transform-gpu"
          >
            <div className="flex items-center justify-between">
              <div className="size-14 rounded-2xl bg-success-100/10 dark:border dark:border-success-100/20 flex items-center justify-center ring-1 ring-success-100/10">
                <Star className="text-success-100" size={24} />
              </div>
              <div className="text-right">
                <p className="text-foreground/20 dark:text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">Peak Load</p>
                <h3 className="text-4xl font-extrabold text-foreground dark:text-white tracking-tighter tabular-nums">{highestScore}%</h3>
              </div>
            </div>
            <p className="text-[11px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-widest">Highest Scoring Record</p>
          </GlowCard>
        </ScrollReveal>
      </section>

      {/* Main Content Divider */}
      <ScrollReveal direction="up" className="flex items-center gap-6 px-4">
         <div className="h-px flex-1 bg-gradient-to-r from-transparent to-foreground/10 dark:to-white/10"></div>
         <div className="flex items-center gap-2 text-foreground/20 dark:text-white/20">
            <Terminal size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Neural Record Stream</span>
         </div>
         <div className="h-px flex-1 bg-gradient-to-l from-transparent to-foreground/10 dark:to-white/10"></div>
      </ScrollReveal>

      {/* History Grid */}
      <section className="px-4">
        {hasInterviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 lg:gap-12">
            {userInterviews.map((interview, index) => (
              <ScrollReveal 
                key={interview.id} 
                direction="up" 
                delay={index * 0.05}
              >
                <InterviewCard
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                  score={interview.totalScore}
                  assessment={interview.finalAssessment}
                />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal direction="up" className="w-full">
            <div className="dimension-card p-20 flex flex-col items-center text-center gap-8 border-dashed border-foreground/10 dark:border-white/10">
              <div className="size-24 rounded-3xl bg-black/[0.02] dark:bg-white/[0.02] dark:border dark:border-white/5 flex items-center justify-center relative">
                <PlayCircle className="text-foreground/20 dark:text-white/20 size-12" />
                <div className="absolute inset-0 rounded-3xl bg-primary-200/10 blur-xl animate-pulse"></div>
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-black text-foreground dark:text-white tracking-tightest uppercase">Empty Logs Found</h2>
                <p className="text-foreground/40 dark:text-white/40 font-medium max-w-sm mx-auto">
                  No interview sessions detected in your neural archives. Initialize your first session to begin tracking.
                </p>
              </div>
              <Button asChild className="px-10 py-7 bg-foreground text-background dark:bg-white dark:text-dark-100 font-black uppercase tracking-[0.2em] text-[11px] rounded-2xl hover:scale-105 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(255,255,255,0.1)]">
                <Link href="/interview">Launch First Session</Link>
              </Button>
            </div>
          </ScrollReveal>
        )}
      </section>

      {/* Back to Base */}
      <ScrollReveal direction="up" className="flex justify-center mt-8">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-[11px] font-black text-foreground/20 dark:text-white/20 uppercase tracking-[0.3em] hover:text-foreground dark:hover:text-white transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Return to Hub
        </Link>
      </ScrollReveal>
    </main>
  );
}
