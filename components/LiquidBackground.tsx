"use client"

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * LIQUID DIMENSION BACKGROUND (V4)
 * A state-of-the-art background using organic color blobs and a 'Gooey' SVG filter.
 * Designed for 60FPS performance and maximum 'Modern' aesthetic impact.
 */
export function LiquidBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none transform-gpu">
      {/* Base Layer */}
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000",
        isDark ? "bg-[#020306]" : "bg-[#f8f9ff]"
      )} />
      
      {/* Layer 1: The Liquid Mesh (SVG Gooey Filter applied to children) */}
      <div className="absolute inset-0 filter-[url(#goo)] opacity-60 dark:opacity-80">
        <svg className="hidden">
          <defs>
            <filter id="goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" result="goo" />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>

        {/* Floating Liquid Blobs */}
        <div className={cn(
          "absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full animate-mesh-glow-1 blur-[60px]",
          isDark ? "bg-[#B066FE]/30" : "bg-purple-400/20"
        )} />
        <div className={cn(
          "absolute top-[40%] right-[10%] w-[400px] h-[400px] rounded-full animate-mesh-glow-2 blur-[60px] [animation-delay:-5s]",
          isDark ? "bg-[#42c748]/20" : "bg-emerald-400/15"
        )} />
        <div className={cn(
          "absolute bottom-[10%] left-[30%] w-[300px] h-[300px] rounded-full animate-mesh-glow-3 blur-[60px] [animation-delay:-10s]",
          isDark ? "bg-primary-600/20" : "bg-indigo-400/15"
        )} />
         <div className={cn(
          "absolute top-[60%] left-1/2 w-[250px] h-[250px] rounded-full animate-float blur-[60px] [animation-delay:-3s]",
          isDark ? "bg-rose-500/15" : "bg-rose-300/10"
        )} />
      </div>

      {/* Finishing Texture Layer (Film Grain) */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('/noise.svg')]" />
      
      {/* Edge Vignette & Floor Fade */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
        "mask-[linear-gradient(to_bottom,black_40%,transparent_100%)]"
      )} />
      
      <style jsx>{`
        @keyframes liquid-drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, 5%) scale(1.1); }
        }
      `}</style>
    </div>
  )
}
