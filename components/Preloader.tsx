"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const Preloader = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    const removeTimer = setTimeout(() => {
      setShouldRender(false);
    }, 2700); // 1.5s delay + 1.2s shutter animation

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none">
      {/* Top Shutter */}
      <div 
        className={`absolute top-0 left-0 w-full h-1/2 bg-white dark:bg-dark-100 border-b border-primary-200/10 dimension-mesh ${!isVisible ? 'shutter-top' : ''}`}
      />
      
      {/* Bottom Shutter */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-1/2 bg-white dark:bg-dark-100 border-t border-primary-200/10 dimension-mesh ${!isVisible ? 'shutter-bottom' : ''}`}
      />

      {/* Logo/Content */}
      <div className={`relative z-[10000] flex flex-col items-center transition-opacity duration-300 ${!isVisible ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}>
        <div className="relative mb-6">
          <div className="size-20 bg-primary-600 dark:bg-transparent rounded-2xl flex items-center justify-center shadow-2xl relative z-10">
            <Image 
              src="/logo.svg" 
              alt="PrepWise Logo" 
              width={45} 
              height={40} 
              className="animate-pulse-slow dark:invert-0 invert-0"
            />
          </div>
          {/* Subtle Glow behind logo */}
          <div className="absolute inset-0 bg-primary-600/20 dark:bg-primary-200/20 blur-3xl rounded-full animate-pulse scale-150"></div>
        </div>
        
        <div className="text-center space-y-1">
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary-600 via-indigo-600 to-primary-700 dark:from-primary-100 dark:to-primary-300 bg-clip-text text-transparent tracking-[0.2em]">
            PREPWISE
          </h1>
          <p className="text-foreground/40 dark:text-light-400 text-[10px] font-bold uppercase tracking-[0.4em]">
            AI Interview Simulator
          </p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
