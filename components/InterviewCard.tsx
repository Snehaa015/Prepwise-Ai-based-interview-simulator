import dayjs from "dayjs";
import Link from "next/link";
import { Calendar, Star, RotateCcw, ArrowRight } from "lucide-react";

import { Button } from "./ui/button";
import ActionButton from "./ActionButton";
import DisplayTechIcons from "./DisplayTechIcons";

import { cn, getRoleEmoji } from "@/lib/utils";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";
import { GlowCard } from "./ui/spotlight-card";

const InterviewCard = ({
  interviewId,
  userId,
  role,
  type,
  techstack,
  createdAt,
  score: propScore,
  assessment: propAssessment,
}: InterviewCardProps) => {
  const { emoji, color } = getRoleEmoji(role);

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;

  const badgeColor =
    {
      Behavioral: "bg-indigo-500/10 text-indigo-600 dark:text-[#818cf8] border-indigo-200 dark:border-[#818cf8]/20",
      Mixed: "bg-purple-500/10 text-purple-600 dark:text-[#a78bfa] border-purple-200 dark:border-[#a78bfa]/20",
      Technical: "bg-emerald-500/10 text-emerald-600 dark:text-[#34d399] border-emerald-200 dark:border-[#34d399]/20",
    }[normalizedType] || "bg-purple-500/10 text-purple-600 dark:text-[#a78bfa] border-purple-200 dark:border-[#a78bfa]/20";

  const formattedDate = dayjs(createdAt || Date.now()).format("MMM D, YYYY");

  const score = propScore;
  const scoreColor = (score !== undefined && score !== null)
    ? score >= 80 
      ? "text-emerald-500 dark:text-[#34d399]" 
    : score >= 60 
      ? "text-purple-500 dark:text-[#a78bfa]" 
      : "text-rose-500 dark:text-[#f87171]"
    : "text-foreground/30 dark:text-white/40";

  const capitalizedRole = role
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

  return (
    <GlowCard 
      glowColor={/Technical/i.test(type) ? "green" : /Behavioral/i.test(type) ? "purple" : "blue"}
      customSize={true}
      className="dimension-card dimension-mesh group w-full max-w-full sm:max-w-[450px] min-h-[620px] h-auto sm:h-[680px] p-5 sm:p-8 !overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-700 transform-gpu will-change-transform"
    >
      <div className="flex flex-col h-full relative z-10">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8 pt-2">
          <div className="relative">
            {/* Core Glow */}
            <div className={cn(
              "absolute inset-0 rounded-full blur-2xl opacity-20 group-hover:opacity-50 transition-all duration-700 animate-pulse-slow",
              color.split(" ").pop()
            )}></div>
            
            {/* Glass Container - Optimized (Removed blur for performance) */}
            <div className={cn(
              "size-20 rounded-2xl flex-center text-4xl shadow-2xl relative z-10 bg-white dark:bg-white/5 transition-all duration-700",
              color
            )}>
              <span className="drop-shadow-lg">{emoji}</span>
            </div>
          </div>

          <div className="text-right">
             <div className={cn(
               "px-4 py-1.5 rounded-xl border text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl transition-all duration-700 bg-white/95 dark:bg-dark-200/90",
               badgeColor
             )}>
               {normalizedType}
             </div>
          </div>
        </div>

        {/* Title & Progress */}
        <div className="space-y-6 mb-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-foreground/80 dark:text-white leading-none tracking-tightest uppercase group-hover:tracking-tighter transition-all duration-700">
              {capitalizedRole}
            </h3>
            <p className="text-[11px] font-medium text-foreground/40 dark:text-white/30 tracking-wide">Autonomous Interview System</p>
          </div>
          
          <div className="relative">
            <div className="w-full h-1 bg-black/[0.03] dark:bg-white/[0.03] rounded-full overflow-hidden">
               <div 
                className={cn(
                   "h-full rounded-full transition-all duration-1000 ease-out transform-gpu",
                  score !== undefined ? "bg-gradient-to-r from-primary-200 to-primary-300" : "bg-foreground/10 dark:bg-white/10"
                )}
                style={{ width: score !== undefined ? `${score}%` : "15%" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Info Grid - Responsive stacking */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 px-4 py-3 bg-primary-600/[0.03] dark:bg-white/[0.02] border border-primary-600/5 dark:border-white/5 rounded-2xl group/item hover:bg-primary-600/[0.06] dark:hover:bg-white/[0.05] transition-colors shadow-sm dark:shadow-none">
            <Calendar className="size-4 text-primary-600 dark:text-primary-200" />
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest">Date</span>
              <span className="text-[11px] font-extrabold text-foreground/70 dark:text-white/60">{formattedDate}</span>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 py-3 bg-primary-700/[0.03] dark:bg-white/[0.02] border border-primary-700/5 dark:border-white/5 rounded-2xl group/item hover:bg-primary-700/[0.06] dark:hover:bg-white/[0.05] transition-colors shadow-sm dark:shadow-none">
            <div className="flex items-center gap-3">
              <Star className="size-4 text-primary-700 dark:text-primary-200" />
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-foreground/20 dark:text-white/20 uppercase tracking-widest">Score</span>
                <span className={cn("text-[13px] font-bold tracking-tighter", scoreColor)}>
                  {score !== undefined ? score : "PENDING"}
                </span>
              </div>
            </div>
            {score !== undefined && <span className="text-[9px] font-bold text-foreground/40 dark:text-white/10">pts</span>}
          </div>
        </div>

        {/* Assessment Box */}
        <div className="h-[100px] shrink-0 bg-gradient-to-br from-primary-200/[0.03] dark:from-white/[0.02] to-transparent border border-foreground/5 dark:border-white/[0.03] rounded-[1.5rem] p-5 relative overflow-hidden group/box dark:hover:border-white/10 transition-all duration-700 transform-gpu">
          <p className="text-[13px] leading-relaxed text-foreground/60 dark:text-white/40 italic font-medium line-clamp-3 group-hover/box:text-foreground/80 dark:group-hover/box:text-white/60 transition-colors">
            {propAssessment ? `"${propAssessment}"` : "Initializing comprehensive assessment engine. Start the session to begin real-time behavioral and technical analysis."}
          </p>
        </div>

        {/* Tech Stack Divider */}
        <div className="my-6 flex items-center gap-4 opacity-20">
           <div className="h-px flex-1 bg-gradient-to-r from-transparent to-foreground dark:to-white"></div>
           <span className="text-[8px] font-bold uppercase tracking-[0.4em] shrink-0">Stack Nodes</span>
           <div className="h-px flex-1 bg-gradient-to-l from-transparent to-foreground dark:to-white"></div>
        </div>

        {/* Technology Labels */}
        <div className="h-[50px] mb-6 px-2 overflow-hidden">
          <DisplayTechIcons techStack={techstack} />
        </div>

        {/* Footer Actions - Responsive stacking */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-auto">
          {(score !== undefined && score !== null) && (
            <ActionButton 
              href={`/interview/${interviewId}`} 
              className="w-full sm:flex-1 py-6 bg-primary-200/[0.05] dark:bg-white/[0.03] border border-primary-200/10 dark:border-white/5 hover:bg-primary-200/[0.1] dark:hover:bg-white/[0.08] dark:hover:border-white/10 text-foreground/60 dark:text-white/50 hover:text-foreground dark:hover:text-white rounded-xl transition-all font-bold uppercase tracking-[0.2em] text-[10px]"
            >
              <RotateCcw className="size-3.5" />
              Retake
            </ActionButton>
          )}

          <ActionButton 
            href={(score !== undefined && score !== null) ? `/interview/${interviewId}/feedback` : `/interview/${interviewId}`} 
            className={cn(
              "w-full sm:flex-[2] py-6 gap-3 rounded-xl shadow-[0_10px_30px_rgba(99,102,241,0.15)] dark:shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] font-bold uppercase tracking-[0.2em] text-[10px] overflow-hidden group/btn border-t border-white/20",
              (score !== undefined && score !== null) 
                ? "bg-foreground text-background dark:bg-white dark:text-dark-100 hover:shadow-foreground/10 dark:hover:shadow-white/10" 
                : "bg-gradient-to-r from-primary-600 to-primary-700 text-white dark:from-primary-200 dark:to-primary-300 dark:text-dark-100 hover:from-primary-700 hover:to-primary-800 dark:hover:from-primary-300 dark:hover:to-primary-400"
            )}
          >
            <div className="relative flex items-center gap-2">
              {(score !== undefined && score !== null) ? (
                <>
                  <Star className="size-4 fill-current" />
                  Performance Report
                </>
              ) : (
                <>
                  <ArrowRight className="size-4" />
                  Launch Interview
                </>
              )}
            </div>
          </ActionButton>
        </div>
      </div>
    </GlowCard>
  );
};

export default InterviewCard;
