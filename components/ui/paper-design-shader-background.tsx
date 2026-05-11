"use client"

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * HIGH-PERFORMANCE CSS MESH GRADIENT
 * Replacing WebGL Shader for 60FPS performance while maintaining the "Dimension" aesthetic.
 */
export function GradientBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base Background */}
      <div className={cn("absolute inset-0 transition-colors duration-1000", isDark ? "bg-[#050508]" : "bg-[oklch(0.99_0.005_250)]")} />
      
      {/* Animated Mesh Gradients */}
      <div className="absolute inset-0 opacity-40 dark:opacity-60">
        <div className={cn(
          "absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full blur-[120px] mix-blend-screen transition-colors duration-1000 animate-mesh-glow-1",
          isDark ? "bg-[#f75353]/30" : "bg-indigo-400/20"
        )} />
        <div className={cn(
          "absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[120px] mix-blend-screen transition-colors duration-1000 animate-mesh-glow-2",
          isDark ? "bg-[#42c748]/20" : "bg-emerald-400/10"
        )} />
        <div className={cn(
          "absolute -bottom-[20%] left-[20%] w-[80%] h-[60%] rounded-full blur-[120px] mix-blend-screen transition-colors duration-1000 animate-mesh-glow-3",
          isDark ? "bg-[#B066FE]/30" : "bg-purple-400/20"
        )} />
      </div>

      {/* Finishing Texture Layer (Static CSS for zero lag) */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[url('/noise.svg')]" />
    </div>
  )
}
