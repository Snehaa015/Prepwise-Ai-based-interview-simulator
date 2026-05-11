"use client";

import { motion, useReducedMotion, Variants } from "motion/react";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  id?: string;
  width?: "fit-content" | "100%";
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

export const ScrollReveal = ({ 
  children, 
  id,
  width = "100%", 
  className, 
  delay = 0,
  direction = "up",
  distance = 30
}: ScrollRevealProps) => {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : (direction === "up" ? distance : direction === "down" ? -distance : 0),
      x: shouldReduceMotion ? 0 : (direction === "left" ? distance : direction === "right" ? -distance : 0),
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.21, 0.47, 0.32, 0.98] as any,
        delay: delay
      }
    },
  };

  return (
    <div id={id} style={{ position: "relative", width, overflow: "visible" }} className={className}>
      <motion.div
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="transform-gpu"
      >
        {children}
      </motion.div>
    </div>
  );
};
