"use client"

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * MAGNETIC DOT GRID BACKGROUND
 * A high-performance canvas-based interactive dot grid.
 * Dots react to mouse proximity with a 'Magnetic' scaling and highlight effect.
 */
export function DottedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!mounted || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width: number;
    let height: number;
    const dotSpacing = 32;
    const dotRadius = 1.2;
    const proximityRadius = 150;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      const dotColor = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.1)";
      const highlightColor = isDark ? "rgba(176, 102, 254, 0.5)" : "rgba(99, 102, 241, 0.4)";

      const cols = Math.ceil(width / dotSpacing);
      const rows = Math.ceil(height / dotSpacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * dotSpacing + dotSpacing / 2;
          const y = j * dotSpacing + dotSpacing / 2;

          const dx = mouseRef.current.x - x;
          const dy = mouseRef.current.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          let scale = 1;
          let currentDotColor = dotColor;

          if (distance < proximityRadius) {
            const factor = 1 - distance / proximityRadius;
            scale = 1 + factor * 2;
            // Linear interpolation of color could be added here for a smoother effect
            currentDotColor = highlightColor;
          }

          ctx.beginPath();
          ctx.arc(x, y, dotRadius * scale, 0, Math.PI * 2);
          ctx.fillStyle = currentDotColor;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted, isDark]);

  if (!mounted) return <div className="absolute inset-0 bg-background" />;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000",
        isDark ? "bg-[#020306]" : "bg-[#fcfcff]"
      )} />
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Edge Vignette & Floor Fade */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
        "mask-[linear-gradient(to_bottom,black_40%,transparent_100%)]"
      )} />
      
      {/* Fine Film Grain for Premium Feel */}
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.015] dark:opacity-[0.03] mix-blend-overlay" />
    </div>
  );
}
