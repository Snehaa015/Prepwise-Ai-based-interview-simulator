import { ReactNode } from "react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/actions/auth.action";

import { GradientBackground } from "@/components/ui/paper-design-shader-background";

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  const isUserAuthenticated = await isAuthenticated();
  if (isUserAuthenticated) redirect("/");

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary-200/30 overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Premium Dimension Background */}
      <GradientBackground />
      
      {/* Subtle Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 size-96 bg-primary-200/5 blur-[100px] rounded-full dark:opacity-100 opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center gap-6">
        {/* Compact Logo Section */}
        <div className="flex flex-col items-center gap-2">
          <div className="size-10 rounded-xl bg-primary-600 dark:bg-white/[0.03] flex items-center justify-center shadow-lg">
            <Image 
              src="/logo.svg" 
              alt="PrepWise Logo" 
              height={24} 
              width={28} 
              className="dark:invert-0 invert-0 opacity-90" 
            />
          </div>
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-foreground/40 dark:text-white/40">
            PrepWise
          </h1>
        </div>

        {/* Content Section */}
        <div className="w-full">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
