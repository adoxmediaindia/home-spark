"use client";

import React from "react";

interface LiquidBackgroundProps {
  className?: string;
  variant?: "ambient" | "deep" | "aurora";
}

export const LiquidBackground: React.FC<LiquidBackgroundProps> = ({
  className = "",
  variant = "ambient",
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Soft Aquatic Caustic Ambient Mesh */}
      <div className="absolute top-[-10%] left-[15%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-br from-cyan-400/12 via-aqua-500/8 to-transparent dark:from-cyan-500/10 dark:via-blue-600/5 dark:to-transparent blur-3xl" />

      <div className="absolute top-[35%] right-[-5%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-gradient-to-bl from-sky-400/10 via-teal-400/6 to-transparent dark:from-sky-500/8 dark:via-cyan-600/5 dark:to-transparent blur-3xl animate-pulse-subtle" />

      {variant === "deep" && (
        <div className="absolute bottom-[-15%] left-[20%] w-[60vw] h-[40vw] rounded-full bg-gradient-to-t from-aqua-600/10 via-cyan-400/5 to-transparent dark:from-navy-800/40 dark:to-transparent blur-3xl" />
      )}

      {/* Very faint fine aquatic line refraction overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(14,165,233,0.06),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(6,182,212,0.05),transparent_70%)]" />
    </div>
  );
};
