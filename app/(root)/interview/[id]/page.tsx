import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Target, Cpu, Activity, Layout } from "lucide-react";

import Agent from "@/components/Agent";
import { cn, getRoleEmoji } from "@/lib/utils";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { GlowCard } from "@/components/ui/spotlight-card";

import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";
import DisplayTechIcons from "@/components/DisplayTechIcons";

export const dynamic = "force-dynamic";

const InterviewDetails = async ({ params }: RouteParams) => {
  const { id } = await params;

  const user = await getCurrentUser();

  const interview = await getInterviewById(id);
  if (!interview) redirect("/");

  const { emoji, color } = getRoleEmoji(interview.role);
  const normalizedType = /mix/gi.test(interview.type) ? "Mixed" : interview.type;

  const badgeColor =
    {
      Behavioral: "bg-[#6366f1]/10 text-[#818cf8] border-[#818cf8]/20",
      Mixed: "bg-[#8b5cf6]/10 text-[#a78bfa] border-[#a78bfa]/20",
      Technical: "bg-[#10b981]/10 text-[#34d399] border-[#34d399]/20",
    }[normalizedType] || "bg-[#8b5cf6]/10 text-[#a78bfa] border-[#a78bfa]/20";

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user?.id!,
  });

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Background Layer */}
      <GradientBackground />
      <div className="absolute inset-0 -z-10 bg-background/60 dark:bg-black/80 backdrop-blur-[2px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-6 sm:px-10 pt-32 pb-20 flex flex-col gap-12">
        {/* Session Control Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 animate-slide-in-bottom text-center sm:text-left">
          <Link 
            href="/interview" 
            className="flex items-center gap-2 text-foreground/40 dark:text-white/40 hover:text-foreground dark:hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
            Active Session Hub
          </Link>

          <div className="flex items-center gap-4 bg-foreground/[0.03] dark:bg-white/[0.03] border border-border dark:border-white/5 rounded-full px-5 py-2 backdrop-blur-md shrink-0">
             <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-success-100 animate-pulse" />
                <span className="text-[9px] font-bold text-foreground/60 dark:text-white/60 uppercase tracking-widest leading-none">Neural Link Sync Complete</span>
             </div>
             <div className="h-4 w-px bg-foreground/10 dark:bg-white/10" />
             <div className="flex items-center gap-2">
               <Activity className="size-3 text-primary-200/50" />
               <span className="text-[9px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-widest leading-none">Live Feed</span>
             </div>
          </div>
        </div>

        {/* Role & Tech Header Layer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 animate-slide-in-bottom stagger-1">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="relative">
              <div className={cn(
                "absolute inset-0 rounded-full blur-2xl opacity-20",
                color.split(" ").pop()
              )}></div>
              <div className={cn(
                "size-20 rounded-[2rem] flex flex-center text-4xl shadow-2xl relative z-10 border border-border dark:border-white/10 bg-background/5 dark:bg-white/[0.03] backdrop-blur-md",
                color
              )}>
                <span className="drop-shadow-lg">{emoji}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl font-extrabold text-foreground dark:text-white uppercase tracking-tightest leading-[0.9] drop-shadow-2xl">
                {interview.role}
              </h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <div className={cn(
                  "px-4 py-1.5 rounded-xl border backdrop-blur-xl text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl transition-all",
                  badgeColor
                )}>
                  {normalizedType} Session
                </div>
                <div className="h-4 w-px bg-foreground/10 dark:bg-white/10 hidden md:block" />
                <DisplayTechIcons techStack={interview.techstack} showAll={true} />
              </div>
            </div>
          </div>
        </div>

        {/* Practice Session Mission Control */}
        <div className="animate-slide-in-bottom stagger-2">
          <div className="dimension-card dimension-mesh !bg-foreground/[0.01] dark:!bg-black/40 border-border dark:border-white/10 p-1 md:p-2 rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="bg-background/40 dark:bg-dark-100/40 rounded-[2.8rem] overflow-hidden p-4 md:p-8">
               <Agent
                userName={user?.name!}
                userId={user?.id!}
                userProfile={user?.profileURL}
                interviewId={id}
                type="practice"
                questions={interview.questions}
                feedbackId={feedback?.id}
              />
            </div>
          </div>
        </div>

        {/* Tactical Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in-bottom stagger-3">
           <div className="p-5 bg-foreground/[0.02] dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-3xl backdrop-blur-md flex flex-col gap-2 group hover:bg-foreground/[0.05] dark:hover:bg-white/[0.05] transition-all justify-center sm:justify-start items-center sm:items-start text-center sm:text-left">
              <Layout className="size-4 text-foreground/20 dark:text-white/20" />
              <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest mt-1">Status</p>
              <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">Ready to Deploy</p>
           </div>
           <div className="p-5 bg-foreground/[0.02] dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-3xl backdrop-blur-md flex flex-col gap-2 group hover:bg-foreground/[0.05] dark:hover:bg-white/[0.05] transition-all justify-center sm:justify-start items-center sm:items-start text-center sm:text-left">
              <Target className="size-4 text-success-100/40" />
              <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest mt-1">Goal</p>
              <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">Session Completion</p>
           </div>
           <div className="p-5 bg-foreground/[0.02] dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-3xl backdrop-blur-md flex flex-col gap-2 group hover:bg-foreground/[0.05] dark:hover:bg-white/[0.05] transition-all justify-center sm:justify-start items-center sm:items-start text-center sm:text-left">
              <Cpu className="size-4 text-primary-200/40" />
              <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest mt-1">Track</p>
              <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">Full Automation</p>
           </div>
           <div className="p-5 bg-foreground/[0.02] dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-3xl backdrop-blur-md flex flex-col gap-2 group hover:bg-foreground/[0.05] dark:hover:bg-white/[0.05] transition-all justify-center sm:justify-start items-center sm:items-start text-center sm:text-left">
              <Activity className="size-4 text-primary-300/40" />
              <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest mt-1">Uptime</p>
              <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">99.9% Sync</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetails;
