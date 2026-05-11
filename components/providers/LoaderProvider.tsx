"use client";

import React, { createContext, useContext, useEffect, useState, useRef, ReactNode, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import RouteLoader from "../RouteLoader";
import { AnimatePresence } from "motion/react";

interface LoaderContextType {
  startLoading: () => void;
  stopLoading: () => void;
  isLoading: boolean;
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

// Internal component to handle route change side effects
// Wrapped in Suspense to prevent build-time bailout
const RouteWatcher = ({ stopLoading }: { stopLoading: () => void }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    stopLoading();
  }, [pathname, searchParams, stopLoading]);

  return null;
};

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const loadingTimer = useRef<NodeJS.Timeout | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startLoading = () => {
    // Only show loader if transition takes longer than 250ms (Smart Delay)
    if (loadingTimer.current) clearTimeout(loadingTimer.current);
    loadingTimer.current = setTimeout(() => {
      setIsLoading(true);
    }, 250);
  };
  
  const stopLoading = () => {
    if (loadingTimer.current) {
      clearTimeout(loadingTimer.current);
      loadingTimer.current = null;
    }
    setIsLoading(false);
  };

  return (
    <LoaderContext.Provider value={{ startLoading, stopLoading, isLoading }}>
      <Suspense fallback={null}>
        <RouteWatcher stopLoading={stopLoading} />
      </Suspense>
      {children}
      <AnimatePresence mode="wait">
        {isLoading && <RouteLoader />}
      </AnimatePresence>
    </LoaderContext.Provider>
  );
};

export const useRouteLoader = () => {
  const context = useContext(LoaderContext);
  if (context === undefined) {
    throw new Error("useRouteLoader must be used within a LoaderProvider");
  }
  return context;
};
