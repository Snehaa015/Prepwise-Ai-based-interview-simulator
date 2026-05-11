"use client"

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * PERFORMANCE NEURAL NEBULA (V5)
 * Optimized for 60FPS using GPU-accelerated CSS transforms.
 * Features: Drifting Blobs, Neural Beams, and Interactive Glow.
 */
export function PerformanceBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking for interactive glow
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setGlowPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setOpacity(1);
    };

    const handleMouseLeave = () => setOpacity(0);

    window.addEventListener("mousemove", handleMouseMove);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      containerRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none transform-gpu"
    >
      {/* Base Layer */}
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000",
        isDark ? "bg-[#020306]" : "bg-[#fcfcff]"
      )} />
      
      {/* Layer 1: GPU-Accelerated Nebula Blobs */}
      <div className="absolute inset-0 opacity-40 dark:opacity-60 overflow-hidden">
        {/* Deep Indigo Bloom */}
        <div className={cn(
          "absolute top-[-10%] left-[10%] w-[70vw] h-[70vh] rounded-full blur-[120px] mix-blend-screen animate-mesh-glow-1 will-change-transform translate-z-0",
          isDark ? "bg-indigo-600/20" : "bg-indigo-400/10"
        )} />
        
        {/* Emerald Accent Bloom */}
        <div className={cn(
          "absolute bottom-[-10%] right-[10%] w-[60vw] h-[60vh] rounded-full blur-[120px] mix-blend-screen animate-mesh-glow-2 will-change-transform translate-z-0",
          isDark ? "bg-emerald-500/15" : "bg-emerald-400/8"
        )} />

        {/* Rose Highlight Bloom */}
        <div className={cn(
          "absolute top-[20%] right-[15%] w-[50vw] h-[50vh] rounded-full blur-[120px] mix-blend-screen animate-mesh-glow-3 will-change-transform translate-z-0",
          isDark ? "bg-purple-600/10" : "bg-rose-400/5"
        )} />
      </div>

      {/* Layer 2: Interactive Ambient Glow (Lightweight div) */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-out pointer-events-none"
        style={{
          opacity: opacity * (isDark ? 0.3 : 0.4),
          background: `radial-gradient(400px circle at ${glowPos.x}px ${glowPos.y}px, ${
            isDark ? 'rgba(176, 102, 254, 0.1), transparent' : 'rgba(99, 102, 241, 0.1), transparent'
          })`,
        }}
      />

      {/* Layer 3: Neural Beams (Optimized CSS-Only Streak Pulse) */}
      <div className="absolute inset-0 overflow-hidden opacity-10 dark:opacity-20 pointer-events-none">
        <div className="absolute top-[15%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-500/30 to-transparent animate-neural-beam" />
        <div className="absolute top-[85%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent animate-neural-beam [animation-delay:4s]" />
      </div>

      {/* Finishing Details: Texture & Vignette */}
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.015] dark:opacity-[0.03] mix-blend-overlay pointer-events-none" />
      
      {/* Edge Vignette & Floor Fade */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
        "mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]"
      )} />
      
      <style jsx>{`
        @keyframes neural-beam {
          0% { transform: scaleX(0); opacity: 0; }
          50% { transform: scaleX(1); opacity: 1; }
          100% { transform: scaleX(0); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
