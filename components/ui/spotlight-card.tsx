"use client";

import React, { useEffect, useRef, useState, ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 }
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96'
};

import { useTheme } from "next-themes";

const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  className = '', 
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const isVisible = useRef(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId: number;
    let latestE: PointerEvent | null = null;

    const updatePointer = () => {
      if (!latestE || !cardRef.current) return;
      
      const { clientX, clientY } = latestE;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      cardRef.current.style.setProperty('--x', x.toFixed(2));
      cardRef.current.style.setProperty('--xp', (x / rect.width).toFixed(2));
      cardRef.current.style.setProperty('--y', y.toFixed(2));
      cardRef.current.style.setProperty('--yp', (y / rect.height).toFixed(2));
      
      latestE = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible.current || window.innerWidth < 768) return;
      latestE = e;
      if (!frameId) {
        frameId = requestAnimationFrame(() => {
          updatePointer();
          frameId = 0;
        });
      }
    };

    const handleEnter = () => {
      if (cardRef.current && window.innerWidth >= 768) {
        cardRef.current.style.setProperty('--is-hovering', '1');
      }
    };

    const handleLeave = () => {
      if (cardRef.current) {
        cardRef.current.style.setProperty('--is-hovering', '0');
      }
    };

    const card = cardRef.current;
    if (card && window.innerWidth >= 768) {
      card.addEventListener('pointerenter', handleEnter);
      card.addEventListener('pointerleave', handleLeave);
      card.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      if (card) {
        card.removeEventListener('pointerenter', handleEnter);
        card.removeEventListener('pointerleave', handleLeave);
        card.removeEventListener('pointermove', onPointerMove);
      }
    };

  }, []);

  const { base, spread } = glowColorMap[glowColor];

  // Determine sizing
  const getSizeClasses = () => {
    if (customSize) {
      return ''; // Let className or inline styles handle sizing
    }
    return sizeMap[size];
  };

  const getInlineStyles = () => {
    // Ensure we only apply dark mode styles after the component has mounted to avoid hydration mismatch
    const shouldShowDark = mounted && isDark;
    
    const backdrop = shouldShowDark ? 'rgba(10, 10, 15, 0.5)' : 'rgba(255, 255, 255, 0.7)';
    const backupBorder = shouldShowDark ? 'var(--backdrop)' : 'rgba(0, 0, 0, 0.04)';

    const baseStyles = {
      '--base': base,
      '--spread': spread,
      '--radius': '14',
      '--border': '3',
      '--backdrop': backdrop,
      '--backup-border': backupBorder,
      '--size': '200',
      '--outer': '1',
      '--is-hovering': '0',
      '--x': '0',
      '--y': '0',
      '--xp': '0',
      '--yp': '0',
      backgroundColor: 'var(--backdrop, transparent)',
      border: 'var(--border-size) solid var(--backup-border)',
      position: 'relative' as const,
      transform: 'translate3d(0, 0, 0)', 
    } as React.CSSProperties;

    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyles;
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={getInlineStyles()}
      className={`
        ${getSizeClasses()}
        ${!customSize ? 'aspect-[3/4]' : ''}
        rounded-2xl 
        relative 
        grid 
        grid-rows-[1fr_auto] 
        shadow-[0_1rem_3rem_-1rem_rgba(0,0,0,0.05)] 
        dark:shadow-[0_1rem_2rem_-1rem_black] 
        p-4 
        gap-4 
        transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
        hover:scale-[1.02]
        hover:shadow-[0_3rem_5rem_-1.5rem_rgba(0,0,0,0.08)]
        dark:hover:shadow-[0_2rem_4rem_-1.5rem_black]
        ${className}
      `}
    >
      <div ref={innerRef} data-glow></div>
      {children}
    </div>
  );
};

export { GlowCard };
