"use client";

import React from "react";

interface WaterWaveProps {
  position?: "top" | "bottom";
  className?: string;
  fillColor?: string;
  height?: number;
  reverse?: boolean;
  opacity?: number;
  showCrestHighlight?: boolean;
}

export const WaterWave: React.FC<WaterWaveProps> = ({
  position = "bottom",
  className = "",
  fillColor,
  height = 70,
  reverse = false,
  opacity = 1,
  showCrestHighlight = true,
}) => {
  const isTop = position === "top";
  const defaultFill = fillColor || "fill-slate-50 dark:fill-navy-950";

  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${
        isTop ? "rotate-180 -mb-1" : "-mt-1"
      } ${className}`}
      style={{ height: `${height}px`, opacity }}
      aria-hidden="true"
    >
      {/* Layer 1: Background Soft Undulating Tide */}
      <div
        className={`absolute inset-0 w-[200%] h-full opacity-35 dark:opacity-20 ${
          reverse ? "animate-water-flow-reverse" : "animate-water-flow-slow"
        }`}
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full text-cyan-400 dark:text-cyan-600 fill-current"
        >
          <path d="M0,0 C150,60 350,15 500,45 C650,75 850,20 1000,50 C1100,70 1180,40 1200,30 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Layer 2: Midground Fluid Wave with Aqua Tone */}
      <div
        className={`absolute inset-0 w-[200%] h-full opacity-55 dark:opacity-40 ${
          reverse ? "animate-water-flow-medium" : "animate-water-flow-reverse"
        }`}
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full text-sky-400/80 dark:text-sky-700/60 fill-current"
        >
          <path d="M0,20 C180,80 320,10 480,50 C640,90 820,30 960,60 C1080,85 1150,55 1200,45 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Layer 3: Foreground Main Wave matching section transition color */}
      <div className="absolute inset-0 w-full h-full">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className={`w-full h-full ${defaultFill}`}
        >
          <path d="M0,40 C160,85 340,30 520,65 C700,100 860,40 1020,70 C1120,88 1170,75 1200,68 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Layer 4: Luminous Crest Highlight */}
      {showCrestHighlight && (
        <div className="absolute inset-x-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-300/60 dark:via-cyan-400/40 to-transparent blur-[1px]" />
      )}
    </div>
  );
};
