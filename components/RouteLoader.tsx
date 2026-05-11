"use client";

import Image from "next/image";
import { motion } from "motion/react";

const RouteLoader = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-white/40 dark:bg-black/40 backdrop-blur-2xl"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 blur-[120px] rounded-full animate-pulse" />
      </div>
      
      <div className="relative flex flex-col items-center">
        {/* Dimension Style Loader */}
        <div className="relative mb-8">
          <div className="size-20 bg-primary-600 rounded-2xl flex items-center justify-center shadow-[0_20px_50px_rgba(99,102,241,0.3)] relative z-10">
            <Image 
              src="/logo.svg" 
              alt="PrepWise" 
              width={45} 
              height={40} 
              className="animate-pulse-slow invert-0"
            />
          </div>
          {/* Orbital Ring */}
          <div className="absolute inset-[-15px] rounded-[2rem] border-2 border-primary-600/20 border-t-primary-600 animate-spin [animation-duration:2s]" />
          <div className="absolute inset-[-30px] rounded-[2.5rem] border border-primary-600/10 border-b-primary-600 animate-spin [animation-duration:3s] direction-reverse" />
          
          <div className="absolute inset-0 bg-primary-600/20 blur-3xl rounded-full animate-pulse scale-150 -z-10"></div>
        </div>

        {/* Text and Pulse */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-col items-center">
             <h2 className="text-2xl font-black bg-gradient-to-r from-primary-600 via-indigo-600 to-primary-700 dark:from-primary-100 dark:to-primary-300 bg-clip-text text-transparent tracking-[0.3em] animate-pulse">
              PREPWISE
            </h2>
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent via-primary-600 to-transparent mt-1" />
          </div>
          
          <div className="flex gap-2 self-center mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary-600/40 animate-bounce [animation-delay:-0.3s]" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary-600/60 animate-bounce [animation-delay:-0.15s]" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-bounce" />
          </div>
        </div>
      </div>
      
      {/* Top Progress bar mimic */}
      <div className="absolute top-0 left-0 w-full h-1 bg-transparent overflow-hidden">
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary-600 to-transparent" 
        />
      </div>
    </motion.div>
  );
};

export default RouteLoader;
