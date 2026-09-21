"use client";

import React, { useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

export const WaterHeroCanvas: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useApp();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      // Draw a subtle static water gradient instead of continuous animation
      const width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
      const height = (canvas.height = canvas.parentElement?.clientHeight || 450);
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, isDark ? "rgba(8, 20, 39, 0.4)" : "rgba(224, 242, 254, 0.35)");
      grad.addColorStop(1, isDark ? "rgba(4, 10, 20, 0.9)" : "rgba(240, 249, 255, 0.8)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      return;
    }

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    let ripples: Ripple[] = [];
    let lastRippleTime = 0;

    const handleResize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.clientWidth : window.innerWidth;
      height = canvas.height = parent ? parent.clientHeight : 500;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Mouse interaction - adds gentle ripples
    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const now = performance.now();
      if (now - lastRippleTime > 180) {
        lastRippleTime = now;
        if (ripples.length < 8) {
          ripples.push({
            x,
            y,
            radius: 2,
            maxRadius: Math.min(80, Math.random() * 40 + 40),
            alpha: 0.45,
            speed: 1.2,
          });
        }
      }
    };

    canvas.addEventListener("mousemove", handlePointerMove);

    // Autonomous natural droplet splashes
    const triggerRandomDroplet = () => {
      if (ripples.length < 5 && Math.random() < 0.03) {
        ripples.push({
          x: Math.random() * width,
          y: Math.random() * (height * 0.7) + height * 0.15,
          radius: 2,
          maxRadius: Math.random() * 50 + 35,
          alpha: 0.35,
          speed: 0.9,
        });
      }
    };

    const render = () => {
      time += 0.015;
      triggerRandomDroplet();

      ctx.clearRect(0, 0, width, height);

      // Layer 1: Ambient aquatic background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      if (isDark) {
        bgGrad.addColorStop(0, "rgba(8, 20, 39, 0.45)");
        bgGrad.addColorStop(0.6, "rgba(10, 26, 52, 0.35)");
        bgGrad.addColorStop(1, "rgba(4, 10, 20, 0.85)");
      } else {
        bgGrad.addColorStop(0, "rgba(240, 249, 255, 0.65)");
        bgGrad.addColorStop(0.6, "rgba(224, 242, 254, 0.45)");
        bgGrad.addColorStop(1, "rgba(248, 250, 252, 0.85)");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Layer 2: Subtle bottom water waves
      const waveBase = height * 0.85;

      // Deep secondary wave
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 15) {
        const y =
          waveBase +
          Math.sin(x * 0.005 + time * 0.8) * 12 +
          Math.cos(x * 0.01 + time * 0.4) * 8;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = isDark
        ? "rgba(14, 165, 233, 0.07)"
        : "rgba(14, 165, 233, 0.08)";
      ctx.fill();

      // Foreground crisp wave
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 12) {
        const y =
          waveBase +
          Math.sin(x * 0.008 - time * 0.9) * 15 +
          Math.sin(x * 0.003 + time * 1.2) * 6;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = isDark
        ? "rgba(6, 182, 212, 0.09)"
        : "rgba(56, 189, 248, 0.12)";
      ctx.fill();

      // Layer 3: Interactive water droplet ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha -= 0.008;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        // Concentric ring 1
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${r.alpha})`
          : `rgba(2, 132, 199, ${r.alpha * 0.85})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Echo ring 2 (lagging behind)
        if (r.radius > 10) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(6, 182, 212, ${r.alpha * 0.5})`
            : `rgba(14, 165, 233, ${r.alpha * 0.45})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handlePointerMove);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-auto select-none w-full h-full ${className}`}
    />
  );
};
