"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  onClick?: () => void;
  disabled?: boolean;
}

const ActionButton = ({
  href,
  children,
  className,
  variant = "default",
  size = "default",
  onClick,
  disabled = false,
}: ActionButtonProps) => {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    
    if (onClick) onClick();

    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    
    router.push(href);
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("relative transition-all duration-300", className)}
      onClick={handleClick}
      disabled={disabled}
    >
      <div className="flex items-center justify-center gap-2">
        {children}
      </div>
    </Button>
  );
};

export default ActionButton;
