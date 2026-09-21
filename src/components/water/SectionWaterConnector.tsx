"use client";

import React from "react";
import { WaterWave } from "./WaterWave";

interface SectionWaterConnectorProps {
  fromColor?: string;
  toColor?: string;
  curveStyle?: "gentle" | "dynamic" | "deep";
  flip?: boolean;
}

export const SectionWaterConnector: React.FC<SectionWaterConnectorProps> = ({
  fromColor = "bg-white dark:bg-navy-900",
  toColor = "bg-slate-50 dark:bg-navy-950",
  curveStyle = "dynamic",
  flip = false,
}) => {
  const height = curveStyle === "gentle" ? 54 : curveStyle === "deep" ? 90 : 70;

  return (
    <div className={`relative w-full z-10 ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <WaterWave
        position="bottom"
        height={height}
        reverse={flip}
        showCrestHighlight={true}
      />
    </div>
  );
};
