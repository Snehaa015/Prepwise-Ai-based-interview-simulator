"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, Brain, Cpu, Database, Binary } from "lucide-react";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";

const ANALYZER_STEPS = [
  { text: "Acquiring Transmission Data...", icon: <Database className="size-5" /> },
  { text: "Decoding Behavioral Patterns...", icon: <Binary className="size-5" /> },
  { text: "Analyzing Speech Context...", icon: <Sparkles className="size-5" /> },
  { text: "Evaluating Technical Depth...", icon: <Cpu className="size-5" /> },
  { text: "Generating Skills Matrix...", icon: <Brain className="size-5" /> },
  { text: "Finalizing Neural Analysis...", icon: <Loader2 className="size-5 animate-spin" /> },
];

interface FeedbackAnalyzerProps {
  interviewId: string;
  userId: string;
}

const FeedbackAnalyzer = ({ interviewId, userId }: FeedbackAnalyzerProps) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Progress through steps visually
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % ANALYZER_STEPS.length);
    }, 3000);

    // Poll for feedback existence
    const pollInterval = setInterval(async () => {
      try {
        const feedback = await getFeedbackByInterviewId({ interviewId, userId });
        if (feedback) {
          router.refresh();
        }
      } catch (error) {
        console.error("Polling error:", error);
      }
    }, 2500);

    return () => {
      clearInterval(stepInterval);
      clearInterval(pollInterval);
    };
  }, [interviewId, userId, router]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-100 p-6">
      <div className="absolute inset-0 pattern opacity-5 pointer-events-none" />
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 size-[500px] bg-primary-200/5 blur-[120px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 size-[500px] bg-success-100/5 blur-[120px] rounded-full animate-pulse-slow delay-700" />

      <div className="max-w-md w-full space-y-12 text-center relative z-10">
        <div className="relative inline-block">
          <div className="size-32 rounded-[2.5rem] bg-dark-200 border border-white/5 flex items-center justify-center shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-200/20 to-transparent animate-pulse" />
            <Brain className="size-16 text-primary-200 relative z-10 animate-float" />
          </div>
          <div className="absolute inset-0 rounded-[2.5rem] border border-primary-200/20 animate-ping opacity-20" />
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tightest text-white">
              Neural <span className="bg-gradient-to-r from-primary-100 to-primary-300 bg-clip-text text-transparent">Analysis</span>
            </h2>
            <p className="text-light-400 font-medium opacity-60">Please wait while the AI evaluates your performance.</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-dark-200 border border-white/5 shadow-xl transition-all duration-700 min-w-[280px]">
              <div className="text-primary-200">
                {ANALYZER_STEPS[currentStep].icon}
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-primary-100 animate-pulse">
                {ANALYZER_STEPS[currentStep].text}
              </span>
            </div>
            
            <div className="w-48 h-1 bg-dark-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-200 to-primary-300 transition-all duration-1000 ease-in-out" 
                style={{ width: `${((currentStep + 1) / ANALYZER_STEPS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-3">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Secure Analysis Link Active</p>
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((i) => (
              <div 
                key={i} 
                className="size-1 rounded-full bg-primary-200/40 animate-pulse" 
                style={{ animationDelay: `${i * 0.2}s` }} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalyzer;
