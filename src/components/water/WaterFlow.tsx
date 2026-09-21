"use client";

import React from "react";

interface WaterFlowProps {
  trajectory?: "curve-around-right" | "wrap-bottom" | "s-curve" | "stream-horizontal";
  className?: string;
  tone?: "azure" | "deep" | "light";
  showDroplets?: boolean;
}

export const WaterFlow: React.FC<WaterFlowProps> = ({
  trajectory = "curve-around-right",
  className = "",
  tone = "azure",
  showDroplets = true,
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {trajectory === "curve-around-right" && (
        <div className="absolute right-[-10%] sm:right-[-5%] top-[-5%] w-[130%] sm:w-[110%] lg:w-[95%] h-[120%] z-0">
          <svg
            viewBox="0 0 900 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Deep Water Stream Base */}
              <linearGradient id="streamDeep" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                <stop offset="40%" stopColor="#0369a1" stopOpacity="0.45" />
                <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
              </linearGradient>

              {/* Translucent Mid Current */}
              <linearGradient id="streamMid" x1="10%" y1="20%" x2="90%" y2="80%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
                <stop offset="35%" stopColor="#06b6d4" stopOpacity="0.65" />
                <stop offset="75%" stopColor="#0284c7" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.2" />
              </linearGradient>

              {/* Luminous Surface Highlight */}
              <linearGradient id="streamHighlight" x1="0%" y1="30%" x2="100%" y2="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
                <stop offset="30%" stopColor="#bae6fd" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
              </linearGradient>

              {/* Dark mode gradient overrides */}
              <linearGradient id="darkStream" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0369a1" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#0891b2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Layer 1: Wide Deep Background Flow that sweeps from top right down around */}
            <path
              d="M 680 -50 C 720 180, 820 320, 680 480 C 560 620, 360 620, 240 760 C 180 830, 260 890, 420 890 C 620 890, 840 760, 920 540 C 990 340, 880 120, 840 -50 Z"
              fill="url(#streamDeep)"
              className="animate-water-undulate"
            />

            {/* Layer 2: Main Curving Water Ribbon enveloping the product casing */}
            <path
              d="M 720 -20 C 740 160, 830 300, 710 440 C 600 570, 410 570, 310 700 C 230 800, 330 860, 470 850 C 620 840, 790 710, 840 520 C 890 320, 830 140, 790 -20 Z"
              fill="url(#streamMid)"
            />

            {/* Layer 3: Caustic Inner Flow Ribbons */}
            <path
              d="M 740 40 C 760 180, 820 280, 730 390 C 640 500, 470 520, 380 640 C 310 730, 380 780, 490 780 C 600 780, 730 680, 770 510 C 800 360, 780 200, 750 40 Z"
              fill="none"
              stroke="url(#streamHighlight)"
              strokeWidth="4"
              strokeLinecap="round"
              className="opacity-70 dark:opacity-50 animate-water-glisten"
            />

            {/* Layer 4: Delicate Secondary Crest Filament */}
            <path
              d="M 700 80 C 730 200, 790 290, 710 380 C 630 470, 490 490, 420 600 C 370 670, 410 720, 480 730"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="18 10 4 10"
              className="opacity-60 dark:opacity-40 animate-water-flow-slow"
            />

            {/* Layer 5: Ambient Liquid Droplets following the water curve */}
            {showDroplets && (
              <g className="opacity-85">
                <circle cx="640" cy="260" r="8" fill="#bae6fd" opacity="0.75" />
                <circle cx="642" cy="258" r="2.5" fill="#ffffff" />

                <circle cx="580" cy="380" r="11" fill="#7dd3fc" opacity="0.8" />
                <circle cx="583" cy="377" r="3.5" fill="#ffffff" />

                <circle cx="510" cy="510" r="7" fill="#bae6fd" opacity="0.7" />
                <circle cx="511" cy="508" r="2" fill="#ffffff" />

                <circle cx="340" cy="670" r="12" fill="#38bdf8" opacity="0.75" />
                <circle cx="343" cy="667" r="4" fill="#ffffff" />

                <circle cx="270" cy="740" r="8.5" fill="#7dd3fc" opacity="0.8" />
                <circle cx="272" cy="738" r="2.5" fill="#ffffff" />
              </g>
            )}
          </svg>
        </div>
      )}

      {trajectory === "wrap-bottom" && (
        <div className="absolute inset-x-0 bottom-[-5%] h-[60%] sm:h-[48%] z-0">
          <svg
            viewBox="0 0 1440 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wrapGradDeep" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                <stop offset="45%" stopColor="#0369a1" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient id="wrapGradCrest" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0.5" />
              </linearGradient>
            </defs>

            {/* Back undulating liquid mass */}
            <path
              d="M0,120 C240,60 480,180 720,110 C960,40 1200,160 1440,90 L1440,400 L0,400 Z"
              fill="url(#wrapGradDeep)"
              className="animate-water-undulate"
            />

            {/* Midground surge embracing the content above */}
            <path
              d="M0,180 C280,110 520,240 800,160 C1080,80 1280,220 1440,160 L1440,400 L0,400 Z"
              fill="url(#wrapGradCrest)"
            />

            {/* Surface crest glint line */}
            <path
              d="M0,178 C280,108 520,238 800,158 C1080,78 1280,218 1440,158"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="opacity-70 dark:opacity-40 animate-water-glisten"
            />
          </svg>
        </div>
      )}

      {trajectory === "s-curve" && (
        <div className="absolute inset-0 w-full h-full z-0 opacity-40 dark:opacity-25">
          <svg
            viewBox="0 0 1200 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M-50,100 C250,50 350,450 650,300 C950,150 1050,550 1300,450"
              stroke="#0ea5e9"
              strokeWidth="80"
              strokeLinecap="round"
              opacity="0.25"
            />
            <path
              d="M-50,100 C250,50 350,450 650,300 C950,150 1050,550 1300,450"
              stroke="#38bdf8"
              strokeWidth="28"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M-50,100 C250,50 350,450 650,300 C950,150 1050,550 1300,450"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="20 14"
              opacity="0.8"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
