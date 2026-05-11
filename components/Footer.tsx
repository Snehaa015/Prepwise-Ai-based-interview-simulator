"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FooterBackgroundGradient } from "@/components/ui/hover-footer";
import { TextHoverEffect } from "@/components/ui/hover-footer";
import { useRouteLoader } from "./providers/LoaderProvider";

const Footer = () => {
  // Footer link data adapted for PrepWise
  const footerLinks = [
    {
      title: "Product",
      links: [
        { label: "Dashboard", href: "/" },
        { label: "Tracks", href: "/history" },
        { label: "Growth Matrix", href: "/" },
        { label: "Identity", href: "/profile" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Technical Guides", href: "/docs" },
        { label: "Behavioral Layer", href: "/docs" },
        { label: "Mixed Logic", href: "/docs" },
        {
          label: "Live Chat",
          href: "#",
          pulse: true,
        },
      ],
    },
  ];

  // Contact info data
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-[#3ca2fa]" />,
      text: "prepwise@gmail.com",
      href: "mailto:prepwise@gmail.com",
    },
    {
      icon: <Phone size={18} className="text-[#3ca2fa]" />,
      text: "+91 985469XXXX",
      href: "tel:+91985469XXXX",
    },
    {
      icon: <MapPin size={18} className="text-[#3ca2fa]" />,
      text: "Vidisha, M.P India",
    },
  ];

  // Social media icons with brand-specific hover colors
  const socialLinks = [
    { 
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z" />
        </svg>
      ), 
      label: "X", 
      href: "#",
      hoverColor: "hover:text-white"
    },
    { 
      icon: <Linkedin size={20} />, 
      label: "LinkedIn", 
      href: "#",
      hoverColor: "hover:text-[#0077B5]"
    },
    { 
      icon: <Github size={20} />, 
      label: "GitHub", 
      href: "#",
      hoverColor: "hover:text-white"
    },
    { 
      icon: <Globe size={20} />, 
      label: "Website", 
      href: "#",
      hoverColor: "hover:text-[#3ca2fa]"
    },
  ];

  const { startLoading } = useRouteLoader();

  return (
    <footer className="bg-[#050505] relative h-fit overflow-hidden border-t border-white/5 w-full">
      <div className="max-w-7xl mx-auto p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-6">
            <Link 
              href="/" 
              onClick={() => startLoading()}
              className="flex items-center space-x-2"
            >
               <div className="size-8 bg-white/10 rounded-lg flex items-center justify-center border border-white/5">
                <Image 
                  src="/logo.svg" 
                  alt="PrepWise Logo" 
                  width={20} 
                  height={20} 
                  className="opacity-80"
                />
              </div>
              <span className="text-white text-2xl font-extrabold tracking-tightest">PrepWise</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/40 font-medium max-w-xs">
              Elite interview preparation powered by advanced AI and behavioral science. Master your narrative today.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-8 opacity-20">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label} className="relative flex items-center">
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        if (link.label === "Live Chat") {
                          e.preventDefault();
                          window.dispatchEvent(new CustomEvent("open-support-chat"));
                        } else if (link.href !== "#") {
                          startLoading();
                        }
                      }}
                      className="text-sm font-medium text-white/40 hover:text-[#3ca2fa] transition-colors"
                    >
                      {link.label}
                    </Link>

                    {link.pulse && (
                      <span className="ml-2 w-1.5 h-1.5 rounded-full bg-primary-200 animate-pulse shadow-[0_0_10px_rgba(202,197,254,0.5)]"></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-8 opacity-20">
              Connection
            </h4>
            <ul className="space-y-5">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-3 group">
                  <div className="size-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary-200/50 transition-all">
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm font-medium text-white/40 hover:text-[#3ca2fa] transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-white/40">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-t border-white/5 my-12" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs space-y-6 md:space-y-0 relative z-50">
          {/* Social icons */}
          <div className="flex space-x-8 text-white/20">
            {socialLinks.map(({ icon, label, href, hoverColor }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className={cn("transition-colors duration-300", hoverColor)}
              >
                {icon}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-white/20 font-medium tracking-tight uppercase">
            &copy; {new Date().getFullYear()} PrepWise Inc. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="lg:flex hidden h-[22rem] -mt-20 -mb-16 pointer-events-none sm:pointer-events-auto overflow-hidden">
        <TextHoverEffect text="PrepWise" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}

export default Footer;
