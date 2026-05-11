"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import { getTechLogos } from "@/lib/utils";

interface TechIcon {
  tech: string;
  url: string;
}

const DisplayTechIcons = ({ techStack, showAll }: TechIconProps) => {
  const [techIcons, setTechIcons] = useState<TechIcon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    async function resolveIcons() {
      try {
        const resolved = await getTechLogos(techStack || []);
        if (mounted) {
          setTechIcons(resolved);
          setLoading(false);
        }
      } catch (error) {
        console.error("[DisplayTechIcons] Error resolving icons:", error);
        if (mounted) setLoading(false);
      }
    }

    resolveIcons();
    return () => { mounted = false; };
  }, [techStack]);

  if (loading) {
    return (
      <div className="flex flex-wrap gap-3 mt-2 animate-pulse">
        {[1, 2].map((i) => (
          <div key={i} className="h-8 w-24 bg-foreground/5 dark:bg-white/5 rounded-xl border border-foreground/5 dark:border-white/5" />
        ))}
      </div>
    );
  }

  const MAX_VISIBLE = showAll ? techIcons.length : 1;
  const visibleTech = techIcons.slice(0, MAX_VISIBLE);
  const remainingTech = techIcons.slice(MAX_VISIBLE);
  const remainingCount = remainingTech.length;

  return (
    <div className="flex flex-wrap gap-3 mt-2">
      {visibleTech.map(({ tech, url }) => (
        <div
          key={tech}
          className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-dark-200 border border-primary-600/5 dark:border-white/5 rounded-xl transition-all duration-300 group shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
        >
          <Image
            src={url}
            alt={tech}
            width={16}
            height={16}
            className="size-4 object-contain group-hover:scale-110 transition-transform"
          />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-foreground/70 dark:text-white/90 whitespace-nowrap group-hover:text-primary-600 dark:group-hover:text-white transition-colors">
            {tech}
          </span>
        </div>
      ))}
      
      {!showAll && remainingCount > 0 && (
        <div className="relative group/tooltip">
          <div className="flex items-center justify-center px-4 py-1.5 bg-white dark:bg-white/[0.08] border border-primary-600/10 dark:border-white/10 rounded-xl shadow-sm cursor-help hover:bg-primary-600/5 dark:hover:bg-white/[0.12] transition-all">
             <span className="text-[11px] font-black tracking-widest text-primary-600/60 dark:text-white/40">
               +{remainingCount}
             </span>
          </div>

          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover/tooltip:opacity-100 translate-y-2 group-hover/tooltip:translate-y-0 transition-all duration-300 pointer-events-none z-50 transform-gpu">
              <div className="bg-white dark:bg-dark-100/95 border border-primary-600/10 dark:border-white/10 rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] min-w-[180px] flex flex-col gap-3 relative">
                <p className="text-[9px] font-black text-foreground/40 dark:text-white/20 uppercase tracking-[0.2em] mb-1">Remaining Stack</p>
                {remainingTech.map(({ tech, url }) => (
                   <div key={tech} className="flex items-center gap-3">
                    <div className="size-6 rounded-lg bg-white dark:bg-white/5 flex items-center justify-center border border-primary-600/10 dark:border-white/5 shadow-sm">
                      <Image src={url} alt={tech} width={14} height={14} className="size-3.5 object-contain" />
                    </div>
                    <span className="text-[10px] font-bold text-foreground/80 dark:text-white/70 uppercase tracking-wider">{tech}</span>
                  </div>
                ))}
                <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white dark:border-t-dark-100"></div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayTechIcons;
