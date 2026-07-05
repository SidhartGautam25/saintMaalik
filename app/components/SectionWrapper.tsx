import React from "react";
import { ThemeType } from "../config/theme";

interface SectionWrapperProps {
  theme: ThemeType;
  className?: string;
  children: React.ReactNode;
  id?: string;
}

export default function SectionWrapper({ theme, className = "", children, id }: SectionWrapperProps) {
  if (theme === "gradient") {
    return (
      <section
        id={id}
        className={`relative bg-gradient-to-br from-[#acd0ff] via-[#dbebff] to-[#f3f8ff] text-slate-900 py-16 md:py-24 border-b border-blue-200/50 overflow-hidden ${className}`}
      >
        {/* Concentric rings wireframe - Left Side (mockup style) */}
        <div className="absolute left-[-180px] top-[-50px] w-[500px] h-[500px] opacity-25 pointer-events-none">
          <svg className="w-full h-full text-blue-500/30" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="100" cy="100" r="90" strokeDasharray="1 3" />
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="50" />
            <circle cx="100" cy="100" r="30" strokeDasharray="2 2" />
          </svg>
        </div>

        {/* Concentric rings wireframe - Right Side (mockup style) */}
        <div className="absolute right-[-180px] top-[10%] w-[500px] h-[500px] opacity-25 pointer-events-none">
          <svg className="w-full h-full text-blue-500/30" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="100" cy="100" r="95" />
            <circle cx="100" cy="100" r="75" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="55" />
            <circle cx="100" cy="100" r="35" />
          </svg>
        </div>

        {/* Ambient glow effects */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-white/40 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Dot Grids on Left and Right */}
        <div className="absolute left-6 top-[20%] w-24 h-24 opacity-25 pointer-events-none hidden md:block">
          <svg className="w-full h-full text-blue-500" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="10" cy="10" r="1.2" /><circle cx="30" cy="10" r="1.2" /><circle cx="50" cy="10" r="1.2" /><circle cx="70" cy="10" r="1.2" />
            <circle cx="10" cy="30" r="1.2" /><circle cx="30" cy="30" r="1.2" /><circle cx="50" cy="30" r="1.2" /><circle cx="70" cy="30" r="1.2" />
            <circle cx="10" cy="50" r="1.2" /><circle cx="30" cy="50" r="1.2" /><circle cx="50" cy="50" r="1.2" /><circle cx="70" cy="50" r="1.2" />
            <circle cx="10" cy="70" r="1.2" /><circle cx="30" cy="70" r="1.2" /><circle cx="50" cy="70" r="1.2" /><circle cx="70" cy="70" r="1.2" />
          </svg>
        </div>
        <div className="absolute right-6 top-[60%] w-24 h-24 opacity-25 pointer-events-none hidden md:block">
          <svg className="w-full h-full text-blue-500" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="10" cy="10" r="1.2" /><circle cx="30" cy="10" r="1.2" /><circle cx="50" cy="10" r="1.2" /><circle cx="70" cy="10" r="1.2" />
            <circle cx="10" cy="30" r="1.2" /><circle cx="30" cy="30" r="1.2" /><circle cx="50" cy="30" r="1.2" /><circle cx="70" cy="30" r="1.2" />
            <circle cx="10" cy="50" r="1.2" /><circle cx="30" cy="50" r="1.2" /><circle cx="50" cy="50" r="1.2" /><circle cx="70" cy="50" r="1.2" />
          </svg>
        </div>

        <div className="relative z-10 w-full">
          {children}
        </div>
      </section>
    );
  }

  // Simple light theme wrapper - premium light blue-gray gradient with subtle decorative lines
  return (
    <section
      id={id}
      className={`relative bg-gradient-to-br from-[#f3f7fd] via-white to-[#f4f7fc] py-16 md:py-24 border-b border-slate-100/60 overflow-hidden ${className}`}
    >
      {/* Decorative background wavy lines (re-creating Image 4's subtle lines) */}
      <div className="absolute inset-y-0 right-0 w-72 opacity-20 pointer-events-none hidden lg:block">
        <svg className="w-full h-full text-blue-900/10" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M0,30 C30,20 70,40 100,30 M0,40 C30,30 70,50 100,40 M0,50 C30,40 70,60 100,50" />
        </svg>
      </div>
      <div className="absolute inset-y-0 left-0 w-72 opacity-20 pointer-events-none hidden lg:block">
        <svg className="w-full h-full text-blue-900/10" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M100,50 C70,60 30,40 0,50 M100,60 C70,70 30,50 0,60 M100,70 C70,80 30,60 0,70" />
        </svg>
      </div>

      <div className="relative z-10 w-full">
        {children}
      </div>
    </section>
  );
}
