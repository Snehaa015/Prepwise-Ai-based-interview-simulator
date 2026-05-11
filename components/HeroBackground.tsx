"use client"

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * STUDIO BLOOM BACKGROUND
 * A highly professional, low-distraction background for the Hero section.
 * Features ultra-subtle color blooms and a technical blueprint grid.
 */
export function HeroBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Base Layer - High Performance Color Shift */}
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000 transform-gpu",
        isDark ? "bg-[#050508]" : "bg-[oklch(0.99_0.005_250)]"
      )} />
      
      {/* Layer 1: The Studio Bloom (Ultra-Subtle corner glows) */}
      <div className="absolute inset-0 overflow-hidden transform-gpu">
        {/* Top-Left Bloom */}
        <div className={cn(
          "absolute -top-[20%] -left-[10%] w-[50%] h-[60%] rounded-full blur-[160px] opacity-40 mix-blend-screen animate-mesh-glow-1",
          isDark ? "bg-indigo-600/20" : "bg-indigo-400/10"
        )} />
        
        {/* Top-Right Bloom */}
        <div className={cn(
          "absolute -top-[15%] -right-[10%] w-[45%] h-[55%] rounded-full blur-[160px] opacity-30 mix-blend-screen animate-mesh-glow-2",
          isDark ? "bg-purple-600/15" : "bg-purple-400/8"
        )} />

        {/* Central Ambient Glow (Lens Flare Light) */}
        <div className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[40%] rounded-full blur-[180px] opacity-20 transform-gpu",
          isDark ? "bg-primary-900/10" : "bg-primary-200/10"
        )} />
      </div>

      {/* Layer 2: Blueprint Grid (Subtle Technical Texture) */}
      <div className="absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_40%,transparent_90%)]">
        <svg className="absolute inset-0 h-full w-full opacity-[0.05] dark:opacity-[0.1]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="blueprintGrid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M 64 0 L 0 0 0 64" fill="none" stroke={isDark ? "#FFFFFF" : "#000000"} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
        </svg>
      </div>

      {/* Layer 3: Depth Texture & Vignette */}
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.015] dark:opacity-[0.03] mix-blend-overlay" />
      
      {/* Footer Fade Out */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
        "mask-[linear-gradient(to_bottom,black_40%,transparent_100%)]"
      )} />
    </div>
  )
}
