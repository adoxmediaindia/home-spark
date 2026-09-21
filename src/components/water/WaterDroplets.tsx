"use client";

import React from "react";

interface DropletConfig {
  top: string;
  left: string;
  size: number;
  delay?: string;
  duration?: string;
  opacity?: number;
  hideOnMobile?: boolean;
}

interface WaterDropletsProps {
  droplets?: DropletConfig[];
  className?: string;
}

const defaultDroplets: DropletConfig[] = [
  { top: "12%", left: "15%", size: 10, delay: "0s", duration: "7s", opacity: 0.75 },
  { top: "28%", left: "82%", size: 14, delay: "1.2s", duration: "8.5s", opacity: 0.65 },
  { top: "45%", left: "8%", size: 8, delay: "2.4s", duration: "6s", opacity: 0.8 },
  { top: "65%", left: "88%", size: 12, delay: "0.8s", duration: "9s", opacity: 0.7, hideOnMobile: true },
  { top: "78%", left: "22%", size: 16, delay: "3s", duration: "8s", opacity: 0.6, hideOnMobile: true },
  { top: "85%", left: "75%", size: 9, delay: "1.8s", duration: "7.2s", opacity: 0.75, hideOnMobile: true },
  { top: "35%", left: "48%", size: 7, delay: "2s", duration: "6.5s", opacity: 0.6, hideOnMobile: true },
  { top: "52%", left: "92%", size: 11, delay: "0.5s", duration: "8s", opacity: 0.7, hideOnMobile: true },
];

export const WaterDroplets: React.FC<WaterDropletsProps> = ({
  droplets = defaultDroplets,
  className = "",
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {droplets.map((drop, idx) => (
        <div
          key={idx}
          style={{
            top: drop.top,
            left: drop.left,
            width: `${drop.size}px`,
            height: `${drop.size}px`,
            opacity: drop.opacity ?? 0.7,
            animationDelay: drop.delay ?? "0s",
            animationDuration: drop.duration ?? "8s",
          }}
          className={`absolute rounded-full animate-droplet-float-${(idx % 3) + 1} ${
            drop.hideOnMobile ? "hidden sm:block" : ""
          }`}
        >
          {/* Realistic Liquid Water Droplet with Caustic Highlight */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-white/90 via-sky-300/60 to-cyan-600/40 dark:from-white/80 dark:via-cyan-400/50 dark:to-blue-900/60 shadow-[0_2px_6px_rgba(14,165,233,0.35)] relative overflow-hidden backdrop-blur-[1px]">
            {/* Specular White Glint */}
            <span className="absolute top-[18%] left-[22%] w-[32%] h-[32%] rounded-full bg-white/95 shadow-sm" />
            {/* Secondary Soft Rim Reflection */}
            <span className="absolute bottom-[15%] right-[20%] w-[25%] h-[25%] rounded-full bg-sky-200/50 blur-[0.5px]" />
          </div>
        </div>
      ))}
    </div>
  );
};
