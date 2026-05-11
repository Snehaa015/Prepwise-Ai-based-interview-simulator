"use client"

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * PRISM AURORA BACKGROUND (V3)
 * A cinematic, ultra-subtle background designed for the highest level of professionalism.
 * Shifting from 'Technical' to 'Atmospheric' depth.
 */
export function HeroBackgroundV2() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Base Layer - High Performance Matte */}
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000 transform-gpu",
        isDark ? "bg-[#020408]" : "bg-[#fcfcff]"
      )} />
      
      {/* Layer 1: The Aurora Blooms (Ultra-Blurred, Organic Motion) */}
      <div className="absolute inset-0 opacity-40 dark:opacity-80 overflow-hidden blur-[120px] sm:blur-[160px] transform-gpu">
        {/* Core Aurora - Indigo */}
        <div className={cn(
          "absolute top-[-10%] left-[10%] w-[80%] h-[70%] rounded-full mix-blend-screen animate-mesh-glow-1 transition-colors duration-1000",
          isDark ? "bg-indigo-600/20" : "bg-indigo-400/10"
        )} />
        
        {/* Accent Aurora - Cyan/Emerald */}
        <div className={cn(
          "absolute bottom-[-10%] right-[5%] w-[60%] h-[60%] rounded-full mix-blend-screen animate-mesh-glow-2 transition-colors duration-1000",
          isDark ? "bg-emerald-500/15" : "bg-cyan-400/8"
        )} />

        {/* Highlight Aurora - Rose/Violet */}
        <div className={cn(
          "absolute top-[20%] right-[10%] w-[50%] h-[50%] rounded-full mix-blend-screen animate-mesh-glow-3 transition-colors duration-1000",
          isDark ? "bg-purple-600/10" : "bg-rose-400/5"
        )} />
      </div>

      {/* Layer 2: The Prism Lens (Subtle central focus light) */}
      <div className={cn(
        "absolute top-[20%] left-1/2 -translate-x-1/2 w-[90%] h-[60%] rounded-full blur-[140px] opacity-10 dark:opacity-20",
        isDark ? "bg-primary-500/10" : "bg-primary-200/20"
      )} />

      {/* Layer 3: Tactile Film Grain (SVG Noise) */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none contrast-150 brightness-110">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="prismNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#prismNoise)" />
        </svg>
      </div>

      {/* Finishing Layer: Vignette & Floor Mask */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
        "mask-[linear-gradient(to_bottom,black_20%,transparent_100%)]"
      )} />
    </div>
  )
}
