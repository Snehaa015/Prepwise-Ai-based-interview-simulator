import { interviewCovers, mappings } from "@/constants";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const techIconBaseURL = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const normalizeTechName = (tech: string) => {
  const key = tech.toLowerCase().replace(/\.js$/, "").replace(/\s+/g, "");
  return mappings[key as keyof typeof mappings];
};

const checkIconExists = async (url: string) => {
  try {
    const response = await fetch(url, { method: "HEAD", cache: 'force-cache' });
    return response.ok; // Returns true if the icon exists
  } catch {
    return false;
  }
};

export const getTechLogos = async (techArray: string[]) => {
  const results = await Promise.all(
    techArray.map(async (techRaw) => {
      // Clean up the tech name (remove "and", "with", etc. and trim)
      const tech = techRaw.replace(/^(and|with|\s)+\s+/i, "").trim();
      const normalized = normalizeTechName(tech);
      if (!normalized) return { tech, url: "/tech.svg" };

      // Try different variants to maximize chances of finding the logo
      const variants = ["original", "plain"];
      for (const variant of variants) {
        const url = `${techIconBaseURL}/${normalized}/${normalized}-${variant}.svg`;
        if (await checkIconExists(url)) {
          return { tech, url };
        }
      }

      return { tech, url: "/tech.svg" };
    })
  );

  return results;
};

export const getRoleEmoji = (role: string = "") => {
  const r = (role || "").toLowerCase();
  if (r.includes("front")) return { emoji: "💻", color: "from-blue-500 to-cyan-400" };
  if (r.includes("back")) return { emoji: "⚙️", color: "from-slate-700 to-slate-900" };
  if (r.includes("full")) return { emoji: "🚀", color: "from-indigo-600 to-purple-500" };
  if (r.includes("ai") || r.includes("data") || r.includes("machine")) return { emoji: "🧠", color: "from-fuchsia-600 to-pink-500" };
  return { emoji: "💼", color: "from-emerald-600 to-teal-500" };
};

export const getRoleCover = (role: string, id?: string) => {
  // We'll handle the emoji/gradient logic directly in the InterviewCard component for better reliability
  return ""; 
};

export const getInterviewCover = (id?: string) => {
  if (!id) {
    const randomIndex = Math.floor(Math.random() * interviewCovers.length);
    return `/covers${interviewCovers[randomIndex]}`;
  }
  
  // Deterministic selection based on ID hash (still using companies for now, but migrating to role covers)
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  
  const index = Math.abs(hash) % interviewCovers.length;
  return `/covers${interviewCovers[index]}`;
};
