import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { 
  ArrowLeft, 
  Target, 
  Cpu, 
  Activity, 
  Layout, 
  Star, 
  Award, 
  TrendingUp, 
  TrendingDown,
  RefreshCcw,
  LayoutDashboard
} from "lucide-react";

import { getFeedbackByInterviewId, getInterviewById } from "@/lib/actions/general.action";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { cn } from "@/lib/utils";
import FeedbackAnalyzer from "@/components/FeedbackAnalyzer";
import DownloadReport from "@/components/DownloadReport";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { GlowCard } from "@/components/ui/spotlight-card";

export const dynamic = "force-dynamic";

const Feedback = async ({ params }: RouteParams) => {
  const { id } = await params;
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  const interview = await getInterviewById(id);
  if (!interview) redirect("/");

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user.id!,
  });

  if (!feedback) {
    return <FeedbackAnalyzer interviewId={id} userId={user.id!} />;
  }

  const score = feedback?.totalScore || 0;
  
  const scoreColors = score >= 80 
    ? { text: "text-success-100", glow: "green", border: "border-success-100/20", bg: "bg-success-100/5" } 
    : score >= 60 
    ? { text: "text-primary-200", glow: "blue", border: "border-primary-200/20", bg: "bg-primary-200/5" } 
    : { text: "text-destructive-100", glow: "red", border: "border-destructive-100/20", bg: "bg-destructive-100/5" };

  const scoreLevel = score >= 80 ? "Exceeds Excellence" : score >= 60 ? "Operational Success" : "Requires Optimization";

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Background Layer */}
      <GradientBackground />
      <div className="absolute inset-0 -z-10 bg-background/60 dark:bg-black/70 backdrop-blur-[2px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-6 sm:px-10 pt-32 pb-20 flex flex-col gap-12">
        {/* Breadcrumb & Meta */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 animate-slide-in-bottom">
          <Link 
            href="/interview" 
            className="flex items-center gap-2 text-primary-600 dark:text-white/40 hover:text-primary-700 dark:hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
            Archive Repository
          </Link>

          <div className="flex items-center gap-4 bg-white dark:bg-white/[0.03] border border-border dark:border-white/5 rounded-full px-5 py-2 shadow-sm shrink-0">
             <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-primary-600 dark:bg-primary-200" />
                <span className="text-[9px] font-bold text-foreground/60 dark:text-white/60 uppercase tracking-widest leading-none">Intelligence Report ID-{id.slice(0, 8)}</span>
             </div>
             <div className="h-4 w-px bg-foreground/10 dark:bg-white/10" />
             <div className="flex items-center gap-2">
                <Activity className="size-3 text-primary-600/40 dark:text-white/30" />
                <span className="text-[9px] font-bold text-foreground/40 dark:text-white/30 uppercase tracking-widest leading-none">Analysis Finalised</span>
             </div>
          </div>
        </div>

        {/* Global Performance Header */}
        <div className="flex flex-col md:flex-row items-stretch gap-8 animate-slide-in-bottom stagger-1">
          {/* Main Score Capsule */}
          <GlowCard 
            glowColor={scoreColors.glow as any}
            customSize={true} 
            className="dimension-card dimension-mesh flex-1 !bg-white dark:!bg-black/40 border-border dark:border-white/10 p-1 md:p-2 rounded-[3.5rem] overflow-hidden shadow-2xl"
          >
            <div className="h-full bg-white dark:bg-dark-100/40 rounded-[3.3rem] overflow-hidden p-8 flex flex-col items-center justify-center text-center space-y-6">
               <div className="relative">
                 <div className={cn("absolute inset-0 blur-3xl opacity-20 scale-150", scoreColors.text)}></div>
                 <div className="relative z-10 size-48 rounded-full bg-foreground/[0.02] dark:bg-white/[0.02] flex flex-center shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-2xl">
                    <div className="text-center">
                       <p className={cn("text-7xl font-extrabold tracking-tightest leading-none", scoreColors.text)}>{score}</p>
                       <p className="text-[10px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-[0.3em] mt-2">Aggregate Index</p>
                    </div>
                 </div>
                 <div className="absolute top-0 right-0 size-14 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md flex flex-center rotate-12 shadow-2xl">
                    <Award className={cn("size-6", scoreColors.text)} />
                 </div>
               </div>
               
               <div className="space-y-2">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-foreground dark:text-white uppercase tracking-tightest leading-[0.9] drop-shadow-2xl">
                    {interview.role}
                  </h1>
                  <p className={cn("text-[11px] font-bold uppercase tracking-[0.3em] opacity-80", scoreColors.text)}>
                    {scoreLevel}
                  </p>
               </div>
            </div>
          </GlowCard>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
             <div className="p-8 bg-white dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-[2.5rem] flex flex-col justify-between group hover:shadow-xl transition-all">
                <Target className="size-6 text-primary-600 dark:text-primary-200/50" />
                <div className="space-y-1">
                   <p className="text-[10px] font-bold text-primary-600/40 dark:text-white/20 uppercase tracking-widest">Session Logic</p>
                   <p className="text-xl font-bold text-foreground/90 dark:text-white/90 uppercase">{interview.type}</p>
                </div>
             </div>
             <div className="p-8 bg-white dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-[2.5rem] flex flex-col justify-between group hover:shadow-xl transition-all">
                <LayoutDashboard className="size-6 text-success-100 dark:text-success-100/50" />
                <div className="space-y-1">
                   <p className="text-[10px] font-bold text-primary-600/40 dark:text-white/20 uppercase tracking-widest">Completion</p>
                   <p className="text-xl font-bold text-foreground/90 dark:text-white/90 uppercase">100% Phase Out</p>
                </div>
             </div>
             <div className="p-8 col-span-full bg-white dark:bg-white/[0.02] border border-border dark:border-white/[0.05] rounded-[2.5rem] flex items-center justify-between group hover:shadow-xl transition-all">
                <div className="flex items-center gap-6">
                   <div className="size-14 rounded-2xl bg-foreground/5 dark:bg-white/5 border border-border dark:border-white/5 flex flex-center">
                      <Image src="/robot.png" alt="AI" width={32} height={32} className="opacity-40" />
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-primary-600/40 dark:text-white/20 uppercase tracking-widest leading-none">Neural Timestamp</p>
                      <p className="text-lg font-bold text-foreground/70 dark:text-white/70 uppercase">
                         {dayjs(feedback.createdAt).format("MMM D, YYYY · HH:mm")}
                      </p>
                   </div>
                </div>
                <div className="hidden sm:block">
                   <DownloadReport interview={interview} feedback={feedback} />
                </div>
             </div>
          </div>
        </div>

         {/* Tactical Breakdown Section */}
         <div className="space-y-10 animate-slide-in-bottom stagger-2">
            <div className="flex items-center gap-4">
               <div className="h-px flex-1 bg-gradient-to-r from-transparent to-foreground/10 dark:to-white/10"></div>
               <h3 className="text-[11px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-[0.5em] shrink-0">System Performance breakdown</h3>
               <div className="h-px flex-1 bg-gradient-to-l from-transparent to-foreground/10 dark:to-white/10"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               {feedback.categoryScores.map((category, index) => (
                 <div key={index} className="dimension-card !bg-white dark:!bg-white/[0.01] border border-border dark:border-white/[0.05] p-8 rounded-[2.5rem] space-y-6 group hover:shadow-xl transition-all duration-500">
                    <div className="flex items-center justify-between">
                       <div className="space-y-1">
                          <span className="text-[9px] font-bold text-primary-600/40 dark:text-primary-200/40 uppercase tracking-widest">Core Attribute 0{index + 1}</span>
                          <h4 className="text-xl font-bold text-foreground dark:text-white uppercase tracking-tight">{category.name}</h4>
                       </div>
                       <div className="text-right">
                          <span className={cn("text-3xl font-extrabold tracking-tighter", 
                            category.score >= 80 ? "text-success-100" : 
                            category.score >= 60 ? "text-primary-200" : "text-destructive-100"
                          )}>
                            {category.score}
                          </span>
                          <span className="text-[10px] font-bold text-foreground/10 dark:text-white/10 ml-1">pts</span>
                       </div>
                    </div>
                   
                    <div className="h-1.5 w-full bg-foreground/[0.03] dark:bg-white/[0.03] rounded-full overflow-hidden">
                       <div 
                         className={cn(
                           "h-full rounded-full transition-all duration-1000 ease-out",
                           category.score >= 80 ? "bg-success-100" : 
                           category.score >= 60 ? "bg-primary-200" : "bg-destructive-100"
                         )}
                         style={{ width: `${category.score}%` }}
                       ></div>
                    </div>
                    <p className="text-sm text-foreground/40 dark:text-white/40 leading-relaxed font-medium group-hover:text-foreground/60 dark:group-hover:text-white/60 transition-colors">
                       {category.comment}
                    </p>
                 </div>
              ))}
           </div>
        </div>

        {/* Narrative Analysis & Vectors */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-in-bottom stagger-3">
            {/* Final Assessment (Narrative) */}
            <div className="lg:col-span-2 dimension-card !bg-white dark:!bg-white/[0.01] border border-border dark:border-white/[0.05] p-10 rounded-[3rem] space-y-8 shadow-[0_20px_60px_rgba(0,0,0,0.03)] dark:shadow-2xl">
               <div className="flex items-center gap-4">
                  <Cpu className="size-5 text-primary-600 dark:text-primary-200" />
                  <h3 className="text-[11px] font-bold text-primary-600/60 dark:text-white/60 uppercase tracking-[0.3em]">Synaptic Synthesis</h3>
               </div>
               <div className="space-y-4">
                  <p className="text-2xl font-extrabold text-foreground dark:text-white uppercase tracking-tightest leading-tight">Final Assessment</p>
                  <p className="text-lg text-foreground/50 dark:text-white/50 leading-relaxed italic font-medium">
                     "{feedback.finalAssessment}"
                  </p>
               </div>
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="p-6 bg-success-100/[0.03] border border-success-100/20 rounded-2xl flex flex-col gap-3">
                      <TrendingUp className="size-5 text-success-100/60" />
                      <p className="text-[10px] font-bold text-success-100 uppercase tracking-widest leading-none">Peak Strength</p>
                      <p className="text-[13px] font-bold text-foreground dark:text-white uppercase opacity-80">{feedback.strengths[0]}</p>
                   </div>
                   <div className="p-6 bg-primary-600/[0.03] dark:bg-primary-200/5 border border-primary-600/10 dark:border-primary-200/10 rounded-2xl flex flex-col gap-3">
                      <TrendingDown className="size-5 text-primary-600/60 dark:text-primary-200/60" />
                      <p className="text-[10px] font-bold text-primary-600 dark:text-primary-200 uppercase tracking-widest leading-none">Primary Friction</p>
                      <p className="text-[13px] font-bold text-foreground dark:text-white uppercase opacity-80">{feedback.areasForImprovement[0]?.slice(0, 30)}...</p>
                   </div>
               </div>
           </div>

           {/* Tactical Vector Lists */}
           <div className="space-y-6">
              <div className="dimension-card !bg-white dark:!bg-success-100/5 border border-success-100/20 p-8 rounded-[2.5rem] flex flex-col gap-6 shadow-sm">
                 <div className="flex items-center gap-2 text-success-100">
                    <Star className="size-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Validated Strengths</span>
                 </div>
                  <ul className="space-y-4">
                     {feedback.strengths.map((str, i) => (
                       <li key={i} className="flex gap-3">
                          <div className="size-1 bg-success-100 rounded-full mt-1.5 shrink-0" />
                          <span className="text-[13px] font-medium text-foreground/70 dark:text-white/60 leading-tight">{str}</span>
                       </li>
                     ))}
                  </ul>
              </div>

              <div className="dimension-card !bg-white dark:!bg-destructive-100/5 border border-destructive-100/20 p-8 rounded-[2.5rem] flex flex-col gap-6 shadow-sm">
                 <div className="flex items-center gap-2 text-destructive-100">
                    <TrendingDown className="size-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Growth Friction</span>
                 </div>
                  <ul className="space-y-4">
                     {feedback.areasForImprovement.map((area, i) => (
                       <li key={i} className="flex gap-3">
                          <div className="size-1 bg-destructive-100 rounded-full mt-1.5 shrink-0" />
                          <span className="text-[13px] font-medium text-foreground/70 dark:text-white/60 leading-tight">{area}</span>
                       </li>
                     ))}
                  </ul>
              </div>
           </div>
        </div>

         {/* Global Hub Actions */}
         <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12 animate-slide-in-bottom stagger-4">
            <Button asChild className="group h-16 px-10 rounded-2xl bg-white dark:bg-white/[0.03] border border-border dark:border-white/5 hover:bg-foreground/[0.03] dark:hover:bg-white/[0.08] hover:border-primary-600/20 dark:hover:border-white/10 text-foreground dark:text-white transition-all shadow-xl">
               <Link href="/" className="flex items-center gap-3">
                  <LayoutDashboard className="size-5 text-primary-600/40 dark:text-white/20 transition-transform group-hover:scale-110" />
                  <span className="font-bold uppercase tracking-[0.2em] text-[10px]">Return to Hub</span>
               </Link>
            </Button>
 
            <Button asChild className="group h-16 px-12 rounded-2xl bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-200 dark:to-primary-300 text-white dark:text-dark-100 transition-all hover:scale-[1.02] shadow-[0_20px_50px_rgba(99,102,241,0.2)] dark:shadow-[0_20px_50px_rgba(202,197,254,0.15)]">
               <Link href={`/interview/${id}`} className="flex items-center gap-3">
                  <RefreshCcw className="size-5 transition-transform group-hover:rotate-180 duration-700" />
                  <span className="font-bold uppercase tracking-[0.2em] text-[10px]">Re-initialise session</span>
               </Link>
            </Button>
           
           <div className="sm:hidden w-full">
              <DownloadReport interview={interview} feedback={feedback} />
           </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
