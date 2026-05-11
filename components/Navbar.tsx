"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import LogoutButton from "./LogoutButton";
import { cn } from "@/lib/utils";


import { ThemeToggle } from "./ThemeToggle";
import { useRouteLoader } from "./providers/LoaderProvider";

interface NavbarProps {
  user: any;
}

const Navbar = ({ user }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutModalActive, setIsLogoutModalActive] = useState(false);
  const { startLoading } = useRouteLoader();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Documentation", href: "/docs" },
    { name: "History", href: "/history" },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-[100] transition-all duration-500 pointer-events-none">
      <motion.div 
        initial={false}
        animate={{
          paddingTop: isScrolled ? "var(--nav-padding-y-scrolled)" : "var(--nav-padding-y-initial)",
          paddingBottom: isScrolled ? "var(--nav-padding-y-scrolled)" : "var(--nav-padding-y-initial)",
          paddingLeft: isScrolled ? "var(--nav-padding-x-scrolled)" : "var(--nav-padding-x-initial)",
          paddingRight: isScrolled ? "var(--nav-padding-x-scrolled)" : "var(--nav-padding-x-initial)",
          marginTop: isScrolled ? "var(--nav-margin-top)" : "0px",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "mx-auto max-w-7xl w-full pointer-events-auto",
          // Define CSS variables for different breakpoints
          "[--nav-padding-y-initial:24px] [--nav-padding-x-initial:16px] sm:[--nav-padding-x-initial:40px]",
          "[--nav-padding-y-scrolled:12px] [--nav-padding-x-scrolled:12px] sm:[--nav-padding-x-scrolled:24px]",
          "[--nav-margin-top:8px] sm:[--nav-margin-top:12px]"
        )}
      >
        <div className={cn(
          "flex items-center justify-between px-4 sm:px-6 py-3 rounded-[2rem] sm:rounded-[2.5rem] transition-all duration-500",
          isScrolled 
            ? "bg-background/40 dark:bg-black/40 backdrop-blur-xl border border-border dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
            : "bg-transparent border-transparent"
        )}>
        {/* Logo Section */}
        <Link 
          href="/" 
          className="flex items-center gap-2 group"
          onClick={() => startLoading()}
        >
          <div className="size-8 bg-primary-600 dark:bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-primary-700 dark:group-hover:bg-white/20 transition-all shadow-lg">
            <Image 
              src="/logo.svg" 
              alt="PrepWise Logo" 
              width={20} 
              height={20} 
              className="opacity-90 group-hover:opacity-100 transition-opacity dark:invert-0 invert-0"
            />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">
            PrepWise
          </span>
        </Link>

        {/* Desktop Navigation - Centered Pill */}
        <div className="hidden md:flex items-center bg-white/70 dark:bg-white/[0.03] backdrop-blur-xl border border-primary-200/10 dark:border-white/[0.08] rounded-full px-1.5 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => startLoading()}
              className="px-5 py-2 rounded-full text-xs font-bold text-foreground/50 hover:text-primary-600 dark:hover:text-foreground hover:bg-primary-600/5 dark:hover:bg-white/[0.05] transition-all"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side - Get Started & Theme Toggle */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          {user ? (
            <div className="relative group animate-fadeIn">
              <Link 
                href="/profile" 
                onClick={() => startLoading()}
                className="flex items-center gap-3 p-1 pr-4 bg-white/80 dark:bg-white/[0.03] backdrop-blur-2xl border border-primary-600/10 dark:border-white/[0.05] rounded-2xl transition-all duration-500 group-hover:border-primary-600/20 group-hover:shadow-[0_4px_20px_rgba(99,102,241,0.1)] dark:hover:shadow-[0_0_30px_rgba(202,197,254,0.1)]"
              >
                  <div className="size-10 rounded-xl overflow-hidden border border-black/5 dark:border-white/5 relative shadow-inner">
                    <Image 
                      src={user?.profileURL || "/user-avatar.png"} 
                      alt="Profile" 
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <span className="text-[12px] font-bold text-foreground/80 dark:text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-200 transition-colors">
                      {user?.name || "Candidate"}
                    </span>
                    <span className="text-[8px] font-black text-foreground/30 dark:text-foreground/70 uppercase tracking-[0.2em] transition-colors duration-500">
                      Neural Port
                    </span>
                  </div>
              </Link>

              {/* Hover Dropdown (Desktop) */}
              <div className="absolute top-full pt-2 right-0 hidden md:group-hover:block animate-fadeIn">
                <div className="min-w-[160px] bg-background backdrop-blur-3xl border border-border dark:border-white/10 rounded-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-1">
                  <Link 
                    href="/profile"
                    onClick={() => startLoading()}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-bold text-foreground/40 hover:text-primary-600 dark:hover:text-foreground hover:bg-primary-600/5 dark:hover:bg-white/5 transition-all"
                  >
                    View Status
                  </Link>
                  <div className="h-px bg-border dark:bg-white/5 mx-2 my-1" />
                  <LogoutButton />
                </div>
              </div>
            </div>
          ) : (
            <Link 
              href="/sign-in?redirect=/interview"
              onClick={() => startLoading()}
              className="hidden sm:block text-[13px] font-bold px-6 py-2.5 rounded-full bg-primary-600 text-white dark:bg-white/10 dark:text-white border border-transparent dark:border-white/10 hover:bg-primary-700 dark:hover:bg-white/20 transition-all shadow-lg"
            >
              Get started
            </Link>
          )}

          {/* Hamburger Button (Mobile) */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex md:hidden size-10 items-center justify-center rounded-xl bg-white dark:bg-white/5 border border-primary-600/10 dark:border-white/10 text-foreground hover:bg-primary-600/5 dark:hover:bg-white/10 transition-all active:scale-95 shadow-sm"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ 
                opacity: isLogoutModalActive ? 0 : 1, 
                height: isLogoutModalActive ? 0 : "auto",
                pointerEvents: isLogoutModalActive ? "none" : "auto"
              }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 overflow-hidden rounded-[2rem] bg-background/80 dark:bg-black/60 backdrop-blur-2xl border border-border dark:border-white/10 p-4 shadow-2xl transition-all duration-300"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-6 py-4 rounded-2xl text-sm font-medium text-foreground/50 hover:text-primary-600 dark:hover:text-foreground hover:bg-primary-600/5 dark:hover:bg-white/5 transition-all active:bg-primary-600/10 dark:active:bg-white/10"
                  >
                    {link.name}
                  </Link>
                ))}
                {!user && (
                  <Link 
                    href="/sign-in?redirect=/interview"
                    onClick={() => {
                      setIsMenuOpen(false);
                      startLoading();
                    }}
                    className="mt-2 px-6 py-4 rounded-2xl text-sm font-bold bg-primary-200 text-black text-center transition-all active:scale-[0.98]"
                  >
                    Get started
                  </Link>
                )}
                {user && (
                  <div className="mt-2 pt-2 border-t border-border dark:border-white/5">
                    <LogoutButton onOpenChange={setIsLogoutModalActive} />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
};

export default Navbar;

