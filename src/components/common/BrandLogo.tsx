"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
  isLink?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "md",
  showTagline = true,
  className = "",
  isLink = true,
}) => {
  const { config } = useApp();

  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-lg font-bold tracking-tight",
    md: "text-xl font-extrabold tracking-tight",
    lg: "text-3xl font-extrabold tracking-tight",
  };

  const content = (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Aquatic Vector Emblem: Water Drop + Spark Core */}
      <div className="relative flex items-center justify-center flex-shrink-0">
        <div
          className={`${iconSizes[size]} rounded-2xl bg-gradient-to-tr from-aqua-600 via-aqua-500 to-cyan-400 p-0.5 shadow-water-md shadow-aqua-500/25 transition-transform duration-300 group-hover:scale-105`}
        >
          <div className="w-full h-full bg-white dark:bg-navy-900 rounded-[14px] flex items-center justify-center relative overflow-hidden">
            {/* Ambient droplet glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-aqua-400/20 via-transparent to-aqua-600/10" />

            {/* Droplet + Spark SVG */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-3/5 h-3/5 relative z-10 text-aqua-600 dark:text-cyan-400 transition-colors"
            >
              {/* Teardrop contour */}
              <path
                d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Spark star in center */}
              <path
                d="M12 7.5v5M9.5 10h5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="15.5" r="1.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Pulsing micro droplet ring */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-aqua-500" />
        </span>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${textSizes[size]} text-slate-900 dark:text-white font-display`}>
            HOME
          </span>
          <span
            className={`${textSizes[size]} text-transparent bg-clip-text bg-gradient-to-r from-aqua-600 to-cyan-500 dark:from-cyan-400 dark:to-sky-300 font-display font-black`}
          >
            SPARK
          </span>
        </div>
        {showTagline && (
          <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
            RO Purifiers • Sales & Care
          </span>
        )}
      </div>
    </div>
  );

  if (isLink) {
    return (
      <Link href="/" aria-label={`${config.brandName} - Home`}>
        {content}
      </Link>
    );
  }

  return content;
};
