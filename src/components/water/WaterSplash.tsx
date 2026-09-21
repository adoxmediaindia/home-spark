"use client";

import React from "react";

interface WaterSplashProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  intensity?: "subtle" | "vibrant";
}

export const WaterSplash: React.FC<WaterSplashProps> = ({
  className = "",
  size = "md",
  intensity = "subtle",
}) => {
  const sizeClasses = {
    sm: "w-48 h-24",
    md: "w-80 h-36 sm:w-96 sm:h-44",
    lg: "w-full max-w-xl h-48 sm:h-56",
  }[size];

  const opacityClass = intensity === "subtle" ? "opacity-75 dark:opacity-60" : "opacity-95 dark:opacity-85";

  return (
    <div
      className={`relative pointer-events-none select-none overflow-visible ${sizeClasses} ${opacityClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 500 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="splashGradPrimary" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.4" />
            <stop offset="40%" stopColor="#0ea5e9" stopOpacity="0.75" />
            <stop offset="80%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="splashGradSecondary" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0369a1" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.8" />
          </linearGradient>

          <radialGradient id="dropletGlint" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.5" />
          </radialGradient>
        </defs>

        {/* Outer Splash Ring / Crown Base */}
        <path
          d="M 50 180 C 120 200, 200 210, 250 208 C 300 210, 380 200, 450 180 C 430 155, 410 162, 380 165 C 330 170, 290 172, 250 172 C 210 172, 170 170, 120 165 C 90 162, 70 155, 50 180 Z"
          fill="url(#splashGradPrimary)"
        />

        {/* Left Splash Jets & Crowns */}
        <path
          d="M 110 168 C 95 140, 75 110, 60 75 C 68 85, 78 105, 92 125 C 105 90, 120 60, 140 30 C 142 50, 138 80, 132 110 C 145 90, 160 70, 180 50 C 178 72, 170 100, 162 130 C 175 145, 195 160, 210 166 C 170 167, 140 165, 110 168 Z"
          fill="url(#splashGradSecondary)"
        />

        {/* Right Splash Jets & Crowns */}
        <path
          d="M 390 168 C 405 140, 425 110, 440 75 C 432 85, 422 105, 408 125 C 395 90, 380 60, 360 30 C 358 50, 362 80, 368 110 C 355 90, 340 70, 320 50 C 322 72, 330 100, 338 130 C 325 145, 305 160, 290 166 C 330 167, 360 165, 390 168 Z"
          fill="url(#splashGradPrimary)"
        />

        {/* Crest Liquid Droplets floating off jets */}
        <circle cx="56" cy="65" r="5" fill="url(#dropletGlint)" />
        <circle cx="142" cy="22" r="6" fill="url(#dropletGlint)" />
        <circle cx="184" cy="42" r="4.5" fill="url(#dropletGlint)" />
        <circle cx="215" cy="80" r="3.5" fill="url(#dropletGlint)" />

        <circle cx="444" cy="65" r="5" fill="url(#dropletGlint)" />
        <circle cx="358" cy="22" r="6" fill="url(#dropletGlint)" />
        <circle cx="316" cy="42" r="4.5" fill="url(#dropletGlint)" />
        <circle cx="285" cy="80" r="3.5" fill="url(#dropletGlint)" />

        {/* Central Caustic Ripple Rings */}
        <ellipse cx="250" cy="188" rx="140" ry="16" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" fill="none" opacity="0.8" />
        <ellipse cx="250" cy="190" rx="90" ry="10" stroke="rgba(14,165,233,0.5)" strokeWidth="2" fill="none" opacity="0.6" />
      </svg>
    </div>
  );
};
