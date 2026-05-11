import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { Sparkles, Mic, ArrowLeft, Target, Cpu } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { GlowCard } from "@/components/ui/spotlight-card";

export const dynamic = "force-dynamic";

const Page = async () => {
  const user = await getCurrentUser();

  if (!user) return redirect("/sign-in");

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Background Layer */}
      <GradientBackground />
      <div className="absolute inset-0 -z-10 bg-background/60 dark:bg-black/60" />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-6 sm:px-10 pt-32 pb-20 flex flex-col gap-10">
        {/* Navigation & Status Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 animate-slide-in-bottom">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-foreground/40 dark:text-white/40 hover:text-foreground dark:hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
            Control Center
          </Link>

          <div className="flex items-center gap-4 bg-white/80 dark:bg-white/[0.05] border border-border dark:border-white/5 rounded-full px-5 py-2">
             <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-success-100 animate-pulse" />
                <span className="text-[9px] font-bold text-foreground/60 dark:text-white/60 uppercase tracking-widest">Neural Link Active</span>
             </div>
             <div className="h-4 w-px bg-foreground/10 dark:bg-white/10" />
             <span className="text-[9px] font-bold text-foreground/30 dark:text-white/30 uppercase tracking-widest">S-X-01 DEPLOYED</span>
          </div>
        </div>

        {/* Hero Content - Dimension Aesthetic */}
        <div className="text-center space-y-6 animate-slide-in-bottom stagger-1">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.9] tracking-tightest uppercase text-foreground dark:text-white drop-shadow-2xl">
              Create <br />
              <span className="bg-gradient-to-r from-primary-200 via-[#B066FE] to-[#FF8E7D] bg-clip-text text-transparent">
                Interview
              </span>
            </h1>
            <p className="text-sm md:text-base text-foreground/40 dark:text-white/40 max-w-2xl mx-auto leading-relaxed font-medium">
              High-fidelity neural tracks modeled after top-tier tech firms. <br className="hidden md:block" />
              Speak naturally, and our AI track will dynamically adapt to your expertise.
            </p>
          </div>

          {/* Interaction Info Badge */}
          <div className="flex justify-center pb-4">
            <div className="px-6 py-3 rounded-2xl bg-muted dark:bg-[#0F1115] border border-border dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 animate-glow-slow">
              <div className="size-10 rounded-xl bg-primary-200/10 flex items-center justify-center border border-primary-200/20 group">
                <Mic className="size-4 text-primary-200 animate-pulse" />
              </div>
              <p className="text-[11px] font-bold text-foreground dark:text-white uppercase tracking-[0.25em] leading-none opacity-80">
                Voice activation enabled
              </p>
            </div>
          </div>
        </div>

        {/* Agent Mission Control */}
        <div className="animate-slide-in-bottom stagger-2">
          <div className="dimension-card dimension-mesh !bg-foreground/[0.01] dark:!bg-black/40 border-border dark:border-white/10 p-1 md:p-2 rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="bg-background/40 dark:bg-dark-100/40 rounded-[2.3rem] overflow-hidden p-4 md:p-8">
               <Agent
                userName={user.name!}
                userId={user.id!}
                userProfile={user.profileURL}
                type="generate"
              />
            </div>
          </div>
        </div>

        {/* Tactical Info Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-in-bottom stagger-3 pt-8">
           <div className="flex items-center gap-4 p-6 bg-white/80 dark:bg-white/[0.03] border border-border dark:border-white/[0.05] rounded-2xl">
              <div className="size-10 rounded-xl bg-success-100/10 flex items-center justify-center">
                 <Target className="size-5 text-success-100/60" />
              </div>
              <div className="space-y-0.5">
                 <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest leading-none">Objective</p>
                 <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">Precision Analysis</p>
              </div>
           </div>

           <div className="flex items-center gap-4 p-6 bg-white/80 dark:bg-white/[0.03] border border-border dark:border-white/[0.05] rounded-2xl">
              <div className="size-10 rounded-xl bg-primary-200/10 flex items-center justify-center">
                 <Cpu className="size-5 text-primary-200/60" />
              </div>
              <div className="space-y-0.5">
                 <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest leading-none">Engine</p>
                 <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">PrepWise S-X Core</p>
              </div>
           </div>

           <div className="flex items-center gap-4 p-6 bg-white/80 dark:bg-white/[0.03] border border-border dark:border-white/[0.05] rounded-2xl">
              <div className="size-10 rounded-xl bg-foreground/5 dark:bg-white/5 flex items-center justify-center">
                 <Sparkles className="size-5 text-foreground/40 dark:text-white/40" />
              </div>
              <div className="space-y-0.5">
                 <p className="text-[9px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest leading-none">Condition</p>
                 <p className="text-[11px] font-bold text-foreground/70 dark:text-white/70 uppercase">Optimal Sync</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
