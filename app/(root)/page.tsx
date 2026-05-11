import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Target, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DottedBackground } from "@/components/DottedBackground";
import InterviewCard from "@/components/InterviewCard";
import ActionButton from "@/components/ActionButton";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
  getCompletedInterviewsByUserId,
} from "@/lib/actions/general.action";
import { GlowCard } from "@/components/ui/spotlight-card";
import { ScrollReveal } from "@/components/ScrollReveal";

async function Home() {
  const user = await getCurrentUser();

  const [totalInterviews, userInterviews, allInterview] = await Promise.all([
    user?.id ? getInterviewsByUserId(user.id) : Promise.resolve([]),
    user?.id ? getCompletedInterviewsByUserId(user.id) : Promise.resolve([]),
    getLatestInterviews({ userId: user?.id }),
  ]);

  const hasPastInterviews = userInterviews?.length! > 0;
  const hasUpcomingInterviews = allInterview?.length! > 0;

  // Filter drafts (interviews created by user but not yet completed)
  const drafts = totalInterviews?.filter(
    (interview) => !userInterviews?.find((u) => u.id === interview.id)
  ) || [];

  return (
    <div className="flex flex-col gap-10 sm:gap-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 overflow-hidden">
        <DottedBackground />
        
        <ScrollReveal className="relative z-10 max-w-5xl">
          <div className="space-y-10 sm:space-y-14">
            <h1 className="text-5xl sm:text-6xl lg:text-[5.2rem] font-extrabold tracking-tightest leading-[1.1] sm:leading-[1.05] balance gpu-accelerated">
              <span className="text-foreground dark:text-white">Prepwise Is The</span> <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-primary-200 via-[#B066FE] to-[#FF8E7D] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">New Standard</span> <br className="hidden sm:block" />
              <span className="text-foreground dark:text-white">For Interview Prep</span>
            </h1>
            
            <div className="space-y-4 gpu-accelerated">
              <p className="text-base sm:text-lg md:text-xl text-foreground/70 dark:text-white/40 max-w-2xl mx-auto font-medium leading-relaxed px-4 sm:px-0">
                The delightfully smart interview platform.<br className="hidden sm:block" />
                Simulate high-stakes scenarios with <span className="text-foreground dark:text-white">elite AI agents</span> that adapt to your unique skill set.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2 sm:pt-4 gpu-accelerated">
              <Link 
                href={user ? "/interview" : "/sign-in?redirect=/interview"}
                className="w-full sm:w-auto group relative flex items-center justify-center gap-2 px-10 py-5 rounded-2xl bg-gradient-to-r from-[#B066FE] to-[#FF8E7D] text-white font-bold text-lg hover:scale-105 transition-all shadow-[0_20px_50px_rgba(176,102,254,0.3)]"
              >
                Join Session
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>

              <ActionButton 
                href="/docs"
                className="w-full sm:w-auto px-10 py-5 h-auto rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-xl text-foreground/70 dark:text-white/60 font-bold text-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-foreground dark:hover:text-white hover:scale-105 transition-all shadow-sm hover:shadow-md"
              >
                How it works
              </ActionButton>
            </div>
          </div>
        </ScrollReveal>
      </section>


      {/* Centered Content Container */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 flex flex-col gap-16 sm:gap-32 pb-20">
        {/* Stats Section - Dimension Revamp */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 py-6 sm:py-10">
          {/* Sessions Stat */}
          <ScrollReveal delay={0.1}>
            <GlowCard 
              glowColor="purple" 
              customSize={true} 
              className="dimension-card group pt-10 pb-8 px-8 flex flex-col gap-6 hover:-translate-y-2 hover:z-30 !h-fit !overflow-visible transition-all duration-500 ease-out"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="size-16 rounded-[1.25rem] bg-primary-200/[0.08] dark:bg-primary-200/10 border border-primary-200/10 dark:border-primary-200/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Image src="/star.svg" alt="Score" width={32} height={32} className="opacity-80 dark:invert-0 invert" />
                </div>
                <div className="text-right">
                  <p className="text-foreground/50 dark:text-light-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Total</p>
                  <h3 className="text-5xl font-black text-foreground dark:text-white tracking-tighter leading-tight tabular-nums drop-shadow-2xl">
                    {userInterviews?.length || 0}
                  </h3>
                </div>
              </div>
              <div className="relative z-10 space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-primary-300 dark:text-primary-200/60">
                  <span>Session Load</span>
                  <span>{(userInterviews?.length ?? 0) > 0 ? "Active" : "Stable"}</span>
                </div>
                <div className="h-1.5 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden dark:border dark:border-white/5">
                  <div className="h-full w-2/3 bg-gradient-to-r from-[#B066FE] to-[#FF8E7D] shadow-[0_0_15px_rgba(176,102,254,0.5)]"></div>
                </div>
              </div>
              <p className="relative z-10 text-[11px] font-medium text-foreground/50 dark:text-white/30 tracking-wide uppercase">Global Sessions Registered</p>
            </GlowCard>
          </ScrollReveal>

          {/* Paths Stat */}
          <ScrollReveal delay={0.2}>
            <GlowCard 
              glowColor="green" 
              customSize={true} 
              className="dimension-card group pt-10 pb-8 px-8 flex flex-col gap-6 hover:-translate-y-2 hover:z-30 !h-fit !overflow-visible transition-all duration-500 ease-out"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="size-16 rounded-[1.25rem] bg-success-100/[0.08] dark:bg-success-100/10 border border-success-100/10 dark:border-success-100/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Image src="/calendar.svg" alt="Calendar" width={32} height={32} className="opacity-80 dark:invert-0 invert" />
                </div>
                <div className="text-right">
                  <p className="text-foreground/50 dark:text-light-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Available</p>
                  <h3 className="text-5xl font-black text-foreground dark:text-white tracking-tighter leading-tight tabular-nums drop-shadow-2xl">
                    {allInterview?.length || 0}
                  </h3>
                </div>
              </div>
              <div className="relative z-10 space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-success-200 dark:text-success-100/60">
                  <span>Path Capacity</span>
                  <span>100% Online</span>
                </div>
                <div className="h-1.5 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden dark:border dark:border-white/5">
                  <div className="h-full w-1/2 bg-gradient-to-r from-success-100 to-success-200 shadow-[0_0_15px_rgba(73,222,80,0.5)]"></div>
                </div>
              </div>
              <p className="relative z-10 text-[11px] font-medium text-foreground/50 dark:text-white/30 tracking-wide uppercase">Active Neural Tracks</p>
            </GlowCard>
          </ScrollReveal>

          {/* Nodes Stat */}
          <ScrollReveal delay={0.3}>
            <GlowCard 
              glowColor="blue" 
              customSize={true} 
              className="dimension-card group pt-10 pb-8 px-8 flex flex-col gap-6 hover:-translate-y-2 hover:z-30 !h-fit !overflow-visible transition-all duration-500 ease-out"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="size-16 rounded-[1.25rem] bg-primary-100/[0.08] dark:bg-primary-100/10 border border-primary-100/10 dark:border-primary-100/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Image src="/tech.svg" alt="Tech" width={32} height={32} className="opacity-80 dark:invert-0 invert" />
                </div>
                <div className="text-right">
                  <p className="text-foreground/50 dark:text-light-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Data</p>
                  <h3 className="text-5xl font-black text-foreground dark:text-white tracking-tighter leading-tight tabular-nums drop-shadow-2xl">
                    {userInterviews?.reduce((acc, interview) => acc + (interview.techstack?.length || 0), 0) || 0}
                  </h3>
                </div>
              </div>
              <div className="relative z-10 space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-primary-300 dark:text-primary-100/60">
                  <span>Node Integrity</span>
                  <span>Encrypted</span>
                </div>
                <div className="h-1.5 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden dark:border dark:border-white/5">
                  <div className="h-full w-3/4 bg-gradient-to-r from-primary-100 to-primary-300 shadow-[0_0_15px_rgba(202,197,254,0.5)]"></div>
                </div>
              </div>
              <p className="relative z-10 text-[11px] font-medium text-foreground/50 dark:text-white/30 tracking-wide uppercase">Verified Tech Stack Nodes</p>
            </GlowCard>
          </ScrollReveal>
        </div>

        {/* Main Content Areas - More compact gaps with optimized scrolling */}
        <div className="space-y-16 sm:space-y-32 optimize-scrolling">
          {/* drafts section - NEW */}
          {drafts.length > 0 && (
            <ScrollReveal direction="right" className="space-y-8">
            <div className="space-y-1 px-2 text-center sm:text-left">
                <h2 className="text-4xl font-extrabold tracking-tightest">Neural Portals</h2>
                <p className="text-base text-foreground/40 dark:text-light-400 font-medium opacity-80">Newly generated interview tracks ready for deployment</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {drafts.map((interview, index) => (
                  <ScrollReveal key={interview.id} delay={index * 0.1}>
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
            </ScrollReveal>
          )}

          {/* Your Interviews Section */}
          <ScrollReveal direction="right" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
              <div className="space-y-1 text-center sm:text-left">
                <h2 className="text-4xl font-extrabold tracking-tightest">Performance History</h2>
                <p className="text-base text-foreground/40 dark:text-light-400 font-medium opacity-80">Historical view of your interview performance</p>
              </div>
              {hasPastInterviews && (
                <Link href="/history" className="px-5 py-2.5 rounded-full border border-primary-200/10 hover:bg-primary-200/5 transition-all text-[10px] font-bold uppercase tracking-widest text-primary-200 flex items-center gap-2 group">
                  Full Records <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {hasPastInterviews ? (
                userInterviews?.slice(0, 3).map((interview, index) => (
                  <ScrollReveal key={interview.id} delay={index * 0.1}>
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
                ))
              ) : (
                <div className="col-span-full glass-card p-16 flex flex-col items-center justify-center text-center border-dashed border-primary-200/20 bg-black/5 dark:bg-dark-200/20">
                  <div className="empty-state-icon size-20 mb-6 bg-primary-200/5">
                    <Image src="/robot.png" alt="No interviews" width={48} height={48} className="opacity-20 translate-y-1.5 dark:invert-0 invert" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground dark:text-white mb-3 uppercase tracking-wider">No Data Detected</h3>
                  <p className="text-sm text-foreground/40 dark:text-light-400 mb-8 max-w-sm font-medium">Your interview history is currently empty. Start an interview to begin.</p>
                  <Button asChild className="btn-primary h-12 px-8">
                    <Link href={user ? "/interview" : "/sign-in?redirect=/interview"}>Start Interview</Link>
                  </Button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Available Tracks */}
          <ScrollReveal id="hub" direction="left" className="space-y-8">
            <div className="space-y-1 px-2 text-center sm:text-left">
              <h2 className="text-4xl font-extrabold tracking-tightest">Interview Hub</h2>
              <p className="text-base text-foreground/40 dark:text-light-400 font-medium opacity-80">Explore pre-configured tracks or build your own custom path</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {hasUpcomingInterviews ? (
                allInterview?.slice(0, 6).map((interview, index) => (
                  <ScrollReveal key={interview.id} delay={index * 0.1}>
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
                ))
              ) : (
                <div className="col-span-full glass-card p-16 flex flex-col items-center justify-center text-center bg-black/5 dark:bg-dark-200/20">
                  <div className="empty-state-icon size-20 mb-6">
                    <Image src="/calendar.svg" alt="No interviews" width={48} height={48} className="opacity-40 dark:invert-0 invert" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground dark:text-white mb-3 uppercase tracking-wider">Tracks Offline</h3>
                  <p className="text-sm text-foreground/40 dark:text-light-400 mb-8 max-w-sm font-medium">Leverage the custom engine to generate a session.</p>
                  <Button asChild className="btn-primary h-12 px-8">
                    <Link href={user ? "/interview" : "/sign-in?redirect=/interview"}>Custom Engine</Link>
                  </Button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Features Grid - Scaled down */}
        <section id="features" className="py-16 border-y border-primary-200/10">
          <ScrollReveal>
            <div className="text-center mb-12 space-y-3">
              <h2 className="text-4xl font-extrabold tracking-tightest">
                Experience Real-Time <span className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-primary-100 dark:to-primary-300 bg-clip-text text-transparent">AI Power</span>
              </h2>
              <p className="text-sm text-foreground/40 dark:text-light-400 max-w-xl mx-auto font-medium">Advanced tools designed to give you the competitive edge.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal delay={0.1}>
              <div className="glass-card p-8 group hover:border-primary-200/50 transition-all duration-500 ease-out">
                <div className="size-14 rounded-2xl bg-primary-200/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="size-7 text-primary-200" />
                </div>
                <h3 className="text-xl font-bold text-foreground dark:text-white mb-3">Intelligent AI</h3>
                <p className="text-sm text-foreground/40 dark:text-light-400 leading-relaxed leading-75">Our AI adapts to your level, asking relevant follow-ups tailored to your stack.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="glass-card p-8 border-success-100/20 group hover:border-success-100/50 transition-all duration-500 ease-out">
                <div className="size-14 rounded-2xl bg-success-100/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="size-7 text-success-100" />
                </div>
                <h3 className="text-xl font-bold text-foreground dark:text-white mb-3">Granular Feedback</h3>
                <p className="text-sm text-foreground/40 dark:text-light-400 leading-relaxed leading-75">Detailed feedback on accuracy, communication, and confidence.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="glass-card p-8 group hover:border-primary-300/50 transition-all duration-500 ease-out">
                <div className="size-14 rounded-2xl bg-primary-300/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="size-7 text-primary-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground dark:text-white mb-3">Track Growth</h3>
                <p className="text-sm text-foreground/40 dark:text-light-400 leading-relaxed leading-75">Track progress over time and see which skills need more focus.</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Final CTA - Dimension Professional */}
        <ScrollReveal distance={50}>
          <section className="relative overflow-visible rounded-[3rem] bg-white/40 dark:bg-[#0A0A0B] border border-primary-200/20 dark:border-white/5 p-12 md:p-24 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] dark:shadow-2xl transition-all duration-700 dimension-mesh backdrop-blur-3xl">
            <div className="relative z-10 max-w-3xl mx-auto space-y-10 animate-fadeIn">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground dark:text-white leading-[1.1] tracking-tight uppercase">
                  Ready to start your <br /> <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-white dark:to-white/60 bg-clip-text text-transparent">first interview?</span>
                </h2>
                <p className="text-base md:text-lg text-foreground/60 dark:text-white/40 max-w-xl mx-auto font-medium leading-relaxed">
                  Join thousands of developers practicing with high-fidelity simulations. Build confidence and master your technical narrative today.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                <Link 
                  href={user ? "/interview" : "/sign-in?redirect=/interview"}
                  className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-foreground text-background dark:bg-white dark:text-dark-100 font-bold text-sm hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] transition-all duration-500 active:scale-95"
                >
                  Start practicing now
                </Link>
                <Link 
                  href="#features" 
                  className="w-full sm:w-auto px-10 py-5 text-sm font-bold text-foreground/60 dark:text-white/40 hover:text-foreground dark:hover:text-white transition-all border border-black/10 dark:border-white/5 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Learn the strategy
                </Link>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-200/10 blur-[120px] rounded-full -z-10"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-300/10 blur-[120px] rounded-full -z-10"></div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}

export default Home;
