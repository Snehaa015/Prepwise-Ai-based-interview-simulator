"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Target, 
  ShieldCheck, 
  Play, 
  Zap, 
  HelpCircle,
  MessageSquare,
  ChevronRight,
  Mic
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const PREDEFINED_TOPICS = [
  { id: "start", label: "How to Start?", icon: <Play size={14} />, answer: "To start, click 'Join Session' on the home page. You can choose a pre-designed track or use the 'Custom Engine' to generate an interview tailored to your specific role and level." },
  { id: "voice", label: "Voice Practice", icon: <Mic size={14} />, answer: "Prepwise uses advanced voice AI. Once you enter a session, ensure your microphone is authorized so you can interact naturally with our AI interviewer in real-time." },
  { id: "feedback", label: "Feedback & Scores", icon: <Target size={14} />, answer: "After every session, we generate a detailed 'Feedback Matrix'. You can see your Technical Accuracy, Communication scores, and Improvement tips in your Performance History." },
  { id: "history", label: "Session History", icon: <HelpCircle size={14} />, answer: "Your practice sessions are automatically saved. You can find them in the 'Performance History' on the home page or view full records in the History tab." },
  { id: "custom", label: "Custom Interviews", icon: <Zap size={14} />, answer: "You can build your own interview tracks for any role (e.g., SE, PM, Data) using the Custom Engine. It adapts the difficulty and technical depth to your skill level." },
  { id: "privacy", label: "Privacy & Data", icon: <ShieldCheck size={14} />, answer: "Your data is secure. All transcripts and feedback are encrypted and linked solely to your professional profile. We never share your practice sessions." }
];

const SupportBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
      // Small delay to ensure the animation has started and the input is mounted if it wasn't
      setTimeout(() => {
        inputRef.current?.focus();
      }, 500);
    };

    window.addEventListener("open-support-chat", handleOpenChat);
    return () => window.removeEventListener("open-support-chat", handleOpenChat);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        const welcome: Message = {
          id: "welcome",
          role: "assistant",
          content: "Hello! I'm your Prepwise Assistant. How can I help you prepare for your next interview today?",
          timestamp: new Date()
        };
        setMessages([welcome]);
        setIsTyping(false);
      }, 800);
    }
    
    if (isOpen) {
      // Focus input when manually opened via toggle too
      setTimeout(() => {
        inputRef.current?.focus();
      }, 500);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleTopicClick = (topicId: string) => {
    const topic = PREDEFINED_TOPICS.find(t => t.id === topicId);
    if (!topic) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: topic.label,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);

    setIsTyping(true);
    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: topic.answer,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    const userQuery = inputValue.toLowerCase();
    setInputValue("");

    setIsTyping(true);
    
    setTimeout(() => {
      let response = "";
      if (userQuery.includes("start") || userQuery.includes("join")) {
        response = PREDEFINED_TOPICS[0].answer;
      } else if (userQuery.includes("voice") || userQuery.includes("speak") || userQuery.includes("mic")) {
        response = PREDEFINED_TOPICS[1].answer;
      } else if (userQuery.includes("feedback") || userQuery.includes("score") || userQuery.includes("result")) {
        response = PREDEFINED_TOPICS[2].answer;
      } else if (userQuery.includes("history") || userQuery.includes("past")) {
        response = PREDEFINED_TOPICS[3].answer;
      } else {
        response = "I'm here to help with your interview prep! Please select one of the common topics below for the most accurate information about Prepwise features.";
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-8 right-8 z-[60] size-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 group cursor-pointer",
          isOpen ? "bg-foreground dark:bg-white text-background dark:text-dark-100" : "bg-gradient-to-br from-[#B066FE] to-[#FF8E7D] text-white"
        )}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={26} />}
      </button>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-[60] w-[90vw] sm:w-[400px] h-[550px] max-h-[70vh] bg-white dark:bg-[#0E0E10] border border-black/10 dark:border-white/10 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary-600 dark:bg-primary-200 flex items-center justify-center text-white dark:text-dark-100 shadow-lg">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground dark:text-white">Help Center</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="size-1.5 rounded-full bg-success-100" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 dark:text-white/40">Assistant Online</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-6"
              data-lenis-prevent
            >
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-2xl text-sm font-medium leading-relaxed",
                    msg.role === "user" 
                      ? "bg-primary-600 dark:bg-primary-200 text-white dark:text-dark-100" 
                      : "bg-black/5 dark:bg-white/10 text-foreground dark:text-white"
                  )}>
                    {msg.content}
                  </div>
                  <span className="mt-1 text-[8px] font-bold uppercase tracking-widest opacity-30 px-2 text-foreground dark:text-white">
                    {msg.role === "assistant" ? "Assistant" : "You"}
                  </span>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start mr-auto">
                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/10 flex gap-1.5">
                    <div className="size-1.5 rounded-full bg-primary-600 dark:bg-primary-200 animate-bounce [animation-delay:-0.3s]" />
                    <div className="size-1.5 rounded-full bg-primary-600 dark:bg-primary-200 animate-bounce [animation-delay:-0.15s]" />
                    <div className="size-1.5 rounded-full bg-primary-600 dark:bg-primary-200 animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions - Horizontal Scroll on Mobile */}
            <div className="px-6 pb-4">
              <div 
                className="flex flex-nowrap md:flex-wrap gap-2 overflow-x-auto md:overflow-x-visible pb-2 scrollbar-hide text-foreground dark:text-white"
                data-lenis-prevent
              >
                {PREDEFINED_TOPICS.map((topic) => (
                  <button 
                    key={topic.id}
                    onClick={() => handleTopicClick(topic.id)}
                    className="flex-none flex items-center gap-2 px-3 py-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-widest hover:bg-primary-600 hover:text-white dark:hover:bg-primary-200 dark:hover:text-dark-100 transition-all active:scale-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                    disabled={isTyping}
                  >
                    {topic.icon}
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <form 
              onSubmit={handleSendMessage}
              className="p-6 pt-2"
            >
              <div className="relative">
                <input 
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full h-12 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-5 text-sm font-bold text-foreground dark:text-white placeholder:text-foreground/30 dark:placeholder:text-white/30 outline-none focus:border-primary-600 dark:focus:border-primary-200 transition-all"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 size-8 rounded-lg bg-foreground dark:bg-white text-background dark:text-dark-100 flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-30 cursor-pointer"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SupportBot;
