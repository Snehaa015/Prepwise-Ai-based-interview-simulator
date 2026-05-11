"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { vapi } from "@/lib/vapi.sdk";
import { interviewer } from "@/constants";
import { createFeedback, extractAndSaveInterview } from "@/lib/actions/general.action";
import { Zap, RotateCcw, Loader2, Sparkles, Mic, Target, Info, Bot } from "lucide-react";
interface Message {
  type: "transcript" | "tool-calls" | "call-start" | "call-end" | string;
  transcriptType?: "partial" | "final";
  role?: "user" | "assistant" | string;
  transcript?: string;
}

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

const CallStatusPill = ({ status }: { status: CallStatus }) => {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === CallStatus.ACTIVE) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } else {
      setDuration(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-center pt-2">
      <div className="flex items-center gap-2 bg-white/95 dark:bg-dark-200/90 rounded-full px-4 py-1.5 border border-border dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-xl">
        <div className={cn(
          "size-1.5 rounded-full",
          status === CallStatus.INACTIVE && "bg-foreground/20 dark:bg-light-400/40",
          status === CallStatus.CONNECTING && "bg-primary-200 animate-pulse",
          status === CallStatus.ACTIVE && "bg-success-100 animate-pulse",
          status === CallStatus.FINISHED && "bg-destructive-100"
        )}></div>
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/40 dark:text-light-400/60">
          {status === CallStatus.INACTIVE && "System Ready"}
          {status === CallStatus.CONNECTING && "Establishing Neural Link..."}
          {status === CallStatus.ACTIVE && `Transmission Active - ${formatDuration(duration)}`}
          {status === CallStatus.FINISHED && "Session Terminated"}
        </span>
      </div>
    </div>
  );
};

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

interface AgentProps {
  userName: string;
  userId: string;
  userProfile?: string;
  interviewId?: string;
  feedbackId?: string;
  type: "generate" | "practice";
  questions?: string[];
}

const Agent = ({
  userName,
  userId,
  userProfile,
  interviewId,
  feedbackId,
  type,
  questions,
}: AgentProps) => {
  const router = useRouter();
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [systemLogs, setSystemLogs] = useState<{ id: string; time: string; msg: string; type: "info" | "error" | "warn" | "success" }[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const addLog = (msg: string, type: "info" | "error" | "warn" | "success" = "info") => {
    setSystemLogs(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      msg,
      type
    }, ...prev].slice(0, 15));
  };

  useEffect(() => {
    const onCallStart = () => {
      setCallStatus(CallStatus.ACTIVE);
    };

    const onCallEnd = () => {
      setCallStatus(CallStatus.FINISHED);
    };

    const onMessage = (message: Message) => {
      if (message.type === "transcript" && message.transcriptType === "final" && message.transcript) {
        const role = (message.role === "user" || message.role === "assistant" || message.role === "system") 
          ? message.role 
          : "assistant";
          
        const newMessage: SavedMessage = { 
          role: role as "user" | "assistant" | "system", 
          content: message.transcript 
        };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const onSpeechStart = () => {
      setIsSpeaking(true);
    };

    const onSpeechEnd = () => {
      setIsSpeaking(false);
    };

    const onError = (error: Error) => {
      console.log("Error:", error);
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);



  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }

    if (callStatus === CallStatus.FINISHED) {
      if (type === "generate") {
        // Use transcript to extract params and save — no Vapi webhook needed
        if (messages.length > 2) {
          addLog("Analysing conversation to extract interview details...", "info");
          extractAndSaveInterview(messages, userId)
            .then((result) => {
              if (result.success) {
                addLog("CONFIRMED: Interview saved to database!", "success");
                setTimeout(() => { router.refresh(); router.push("/"); }, 2000);
              } else {
                addLog(`Save failed: ${result.error}`, "error");
                setTimeout(() => { router.refresh(); router.push("/"); }, 3000);
              }
            })
            .catch(() => {
              addLog("Connection error — redirecting...", "warn");
              setTimeout(() => { router.refresh(); router.push("/"); }, 2000);
            });
        } else {
          // No transcript captured — just redirect
          addLog("No transcript captured — redirecting...", "warn");
          router.refresh();
          router.push("/");
        }
      } else {
        setIsAnalyzing(true);
        // Fire and forget feedback creation
        createFeedback({
          interviewId: interviewId!,
          userId: userId!,
          transcript: messages,
          feedbackId,
        }).catch(err => console.error("Feedback trigger failed:", err));
        
        // Cinematic delay for "Dimension" experience
        const timer = setTimeout(() => {
          router.push(`/interview/${interviewId}/feedback`);
        }, 6000);
        
        return () => clearTimeout(timer);
      }
    }
  }, [messages, callStatus, feedbackId, interviewId, router, type, userId]);

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);

    if (type === "generate") {
      await vapi.start(
        undefined,
        undefined,
        undefined,
        process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID!,
        {
          variableValues: {
            username: userName,
            userid: userId,
          },
        }
      );
    } else {
      let formattedQuestions = "";
      if (questions) {
        formattedQuestions = questions
          .map((question) => `- ${question}`)
          .join("\n");
      }

      await vapi.start(interviewer, {
        variableValues: {
          questions: formattedQuestions,
          interviewId: interviewId,
          userid: userId,
        },
      });
    }
  };

  const handleDisconnect = () => {
    try {
      setCallStatus(CallStatus.FINISHED);
      vapi.stop();
    } catch (error) {
      console.warn("Vapi disconnect handled:", error);
    }
  };





  return (
    <div className="space-y-12 max-w-5xl mx-auto relative">
      {/* Cinematic Analysis Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-[100] bg-white/95 dark:bg-black/95 flex flex-center animate-fadeIn">
           <div className="absolute inset-0 bg-gradient-to-b from-primary-200/5 to-transparent pointer-events-none" />
           <div className="max-w-md w-full p-10 flex flex-col items-center text-center space-y-8 animate-slide-in-bottom">
              <div className="relative">
                <div className="size-32 rounded-full border border-border dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] flex flex-center">
                  <div className="size-20 rounded-full border-t-2 border-primary-200 animate-spin" />
                </div>
                <div className="absolute inset-0 flex flex-center">
                   <Target className="size-10 text-primary-200 animate-pulse" />
                </div>
              </div>

              <div className="space-y-4">
                 <h2 className="text-3xl font-black text-foreground dark:text-white uppercase tracking-tightest leading-tight">
                   Synthesizing <br />
                   <span className="bg-gradient-to-r from-primary-200 to-primary-300 bg-clip-text text-transparent">Nexus Intelligence</span>
                 </h2>
                 <p className="text-[11px] font-black text-foreground/40 dark:text-white/40 uppercase tracking-[0.3em] animate-pulse">
                   Preparing your feedback, give us a moment...
                 </p>
              </div>

              <div className="w-full h-px bg-foreground/10 dark:bg-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 bg-primary-200 animate-progress-loading" />
              </div>

              <div className="flex items-center gap-4 pt-4">
                 <div className="flex flex-col items-center">
                    <span className="text-[9px] font-black text-primary-200 uppercase tracking-widest">Logic</span>
                    <span className="text-[8px] font-bold text-foreground/20 dark:text-white/20 uppercase">Core-01</span>
                 </div>
                 <div className="h-6 w-px bg-foreground/10 dark:bg-white/10" />
                 <div className="flex flex-col items-center">
                    <span className="text-[9px] font-black text-primary-200 uppercase tracking-widest">Sync</span>
                    <span className="text-[8px] font-bold text-foreground/20 dark:text-white/20 uppercase">Complete</span>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Call Status Header - More elegant pill */}
      <CallStatusPill status={callStatus} />

      {/* Main Interaction Stage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 relative">
        {/* Glow behind stage */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-72 bg-primary-200/5 blur-[100px] rounded-full -z-10 animate-pulse-slow pointer-events-none" />

        {/* AI Interviewer Card */}
        <div className="relative group overflow-hidden bg-white/90 dark:bg-dark-200/40 border border-border dark:border-white/5 rounded-[2.5rem] p-6 flex flex-col items-center gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-2xl transition-all hover:border-primary-200/20">
          <div className="absolute inset-0 pattern opacity-5 pointer-events-none" />
          
          <div className="relative">
            <div className="relative z-10 size-24 rounded-full border border-border dark:border-primary-200/20 bg-muted dark:bg-dark-100/50 flex items-center justify-center shadow-[0_0_30px_rgba(202,197,254,0.05)]">
              <div className="size-16 rounded-full bg-gradient-to-br from-primary-600/10 via-primary-200/5 to-transparent dark:from-primary-200/10 dark:to-primary-300/5 flex items-center justify-center border border-primary-200/10">
                <Bot className="size-8 text-primary-600 dark:text-primary-200/80" />
              </div>
            </div>
            {isSpeaking && (
              <div className="absolute inset-[-4px] rounded-full border border-primary-200/20 animate-ping opacity-40" />
            )}
          </div>

          <div className="text-center space-y-1 relative z-10">
            <h3 className="text-xl font-black tracking-tightest">AI System</h3>
            <p className="text-[8px] font-black text-primary-600 dark:text-primary-200 uppercase tracking-[0.2em] opacity-60 dark:opacity-40">Neural Interview Engine</p>
          </div>
        </div>

        {/* Candidate Card */}
        <div className="relative group overflow-hidden bg-white/90 dark:bg-dark-200/40 border border-border dark:border-white/5 rounded-[2.5rem] p-6 flex flex-col items-center gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-2xl transition-all hover:border-success-100/20">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-success-100/5 to-transparent pointer-events-none" />
          
          <div className="relative">
            <div className="relative z-10 size-24 rounded-full border border-border dark:border-success-100/20 bg-muted dark:bg-dark-100/50 overflow-hidden">
              <Image src={userProfile || "/user-avatar.png"} alt={userName} fill className="object-cover" />
            </div>
            {callStatus === CallStatus.ACTIVE && (
              <div className="absolute -bottom-1 -right-1 size-7 bg-success-100 rounded-full border-2 border-background dark:border-dark-100 flex items-center justify-center animate-bounce shadow-xl">
                <Mic className="size-3 text-white" />
              </div>
            )}
          </div>

          <div className="text-center space-y-1 relative z-10">
            <h3 className="text-xl font-black tracking-tightest">{userName}</h3>
            <p className="text-[8px] font-black text-success-100/60 uppercase tracking-[0.2em]">Authorized Candidate</p>
          </div>
        </div>
      </div>

      {/* Unified Control & Hint Center */}
      <div className="flex flex-col items-center gap-6 py-2">
        {callStatus !== "ACTIVE" ? (
          <div className="flex flex-col items-center gap-4 w-full max-w-[280px]">
            <button 
              onClick={() => handleCall()}
              disabled={callStatus === CallStatus.CONNECTING}
              className={cn(
                "group relative h-12 w-full rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-200 dark:to-primary-200 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_30px_rgba(99,102,241,0.2)] dark:shadow-[0_0_20px_rgba(202,197,254,0.15)] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              )}
            >
              <div className="flex items-center justify-center gap-2 text-white dark:text-dark-100">
                {callStatus === CallStatus.CONNECTING ? <Loader2 className="size-4 animate-spin" /> : <Zap className="size-4 fill-current" />}
                <span className="text-xs font-black uppercase tracking-[0.15em]">
                  {callStatus === CallStatus.CONNECTING 
                    ? "Establishing..." 
                    : type === "generate" ? "Create Interview" : "Start Interview"}
                </span>
              </div>
            </button>
            <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-primary-200/10 bg-primary-600/[0.05] dark:bg-primary-200/10 animate-fadeIn">
              <Info className="size-3.5 text-primary-600 dark:text-primary-200" />
              <p className="text-[10px] font-black text-foreground/50 dark:text-light-400 uppercase tracking-widest opacity-80">
                AI waits for your first spoken word to optimize responses
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 w-full max-w-sm">
            <button 
              onClick={() => handleDisconnect()}
              className="group relative h-16 w-full rounded-2xl bg-white dark:bg-dark-200 border border-border dark:border-white/5 transition-all duration-300 hover:bg-destructive-100/10 hover:border-destructive-100/40 cursor-pointer shadow-lg"
            >
              <div className="flex items-center justify-center gap-3 text-foreground/40 dark:text-light-400 group-hover:text-destructive-100 transition-colors">
                <RotateCcw className="size-5 transition-transform group-hover:rotate-180 duration-700" />
                <span className="font-black uppercase tracking-widest">End Session</span>
              </div>
            </button>
          </div>
        )}

        {/* Live Transcript Bubble */}
        {messages.length > 0 && (
          <div className="w-full max-w-2xl bg-white dark:bg-dark-200/60 border border-border dark:border-white/5 rounded-[2rem] p-8 shadow-2xl relative animate-slide-in-bottom">
             <div className="flex items-center gap-2.5 mb-4">
              <div className="size-2 rounded-full bg-primary-600 dark:bg-primary-200 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-600 dark:text-primary-200">Live Transcript</p>
            </div>
            <p className="text-lg text-foreground/40 dark:text-light-400 font-medium leading-relaxed italic opacity-90 mx-auto text-center">
              "{lastMessage}"
            </p>
          </div>
        )}

        {/* Pro Tips Grid - More compact & visual */}
        {callStatus === CallStatus.INACTIVE && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full stagger-6">
            {[
              { label: "Clarity", text: "Speak moderate paced", icon: <Target className="size-4" /> },
              { label: "Structure", text: "Use STAR method", icon: <Zap className="size-4" /> },
              { label: "Stability", text: "Check your mic focus", icon: <Sparkles className="size-4" /> }
            ].map((tip, i) => (
              <div key={i} className="bg-white/80 dark:bg-dark-200/60 p-6 flex flex-col items-center text-center gap-3 group border-border dark:border-white/5 hover:border-primary-200/20 transition-all duration-500 shadow-xl">
                <div className="size-10 rounded-xl bg-primary-200/10 flex items-center justify-center text-primary-200 border border-primary-200/20 group-hover:scale-110 transition-transform">
                  {tip.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-foreground dark:text-white uppercase tracking-widest mb-1">{tip.label}</p>
                  <p className="text-[11px] text-foreground/40 dark:text-light-400 opacity-60">{tip.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Technical Transmission Terminal (The "Dimension" Console) */}
        <div className="w-full max-w-4xl mx-auto mt-12 bg-black/40 dark:bg-black/60 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="size-1.5 rounded-full bg-primary-200 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-200">Technical Transmission Terminal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="size-1.5 rounded-full bg-white/10" />
              <div className="size-1.5 rounded-full bg-white/10" />
              <div className="size-1.5 rounded-full bg-white/10" />
            </div>
          </div>
          
          <div className="p-6 font-mono text-[11px] space-y-2.5 max-h-[250px] overflow-y-auto scrollbar-hide">
            {systemLogs.length === 0 ? (
              <p className="text-white/20 italic">Waiting for satellite uplink...</p>
            ) : (
              systemLogs.map((log) => (
                <div key={log.id} className="flex gap-4 animate-slide-in-right">
                  <span className="text-white/30 shrink-0">[{log.time}]</span>
                  <span className={cn(
                    "font-bold uppercase tracking-widest shrink-0 w-16",
                    log.type === "info" && "text-primary-200/60",
                    log.type === "error" && "text-destructive-100",
                    log.type === "warn" && "text-warning-100",
                    log.type === "success" && "text-success-100"
                  )}>
                    {log.type}
                  </span>
                  <span className={cn(
                    "leading-relaxed",
                    log.type === "error" ? "text-destructive-100" : "text-white/60"
                  )}>
                    {log.msg}
                  </span>
                </div>
              ))
            )}
            <div className="h-2 w-1.5 bg-primary-200/40 animate-pulse inline-block ml-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agent;
