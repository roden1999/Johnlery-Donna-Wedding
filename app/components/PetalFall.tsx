"use client";

import { useEffect, useRef, useState } from "react";
import Snowfall from "react-snowfall";

// Midnight-and-silver petal palette.
const PETAL_COLORS = ["#ffffff", "#eef1f6", "#d5dce7", "#aeb9ca", "#8fa3c4"];

/** Paints one soft, silvery petal onto a small canvas the snowfall can use as an image. */
function paintPetal(color: string) {
  const canvas = document.createElement("canvas");
  // Square canvas: the snowfall draws every image into a square of `radius` px.
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.translate(8, 0);
  const gradient = ctx.createLinearGradient(0, 0, 48, 64);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.55, color);
  gradient.addColorStop(1, color);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(24, 2);
  ctx.bezierCurveTo(46, 14, 44, 46, 24, 62);
  ctx.bezierCurveTo(4, 46, 2, 14, 24, 2);
  ctx.fill();
  // A faint centre vein catches the light like a real petal.
  ctx.strokeStyle = "rgba(255, 255, 255, .55)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(24, 8);
  ctx.quadraticCurveTo(26, 34, 24, 56);
  ctx.stroke();
  return canvas;
}

type Falling = { petals: HTMLCanvasElement[]; count: number } | null;

/**
 * Silver petals drifting down behind a section's content.
 * Only runs while the section is on screen, uses fewer petals on phones,
 * and stays off for visitors who prefer reduced motion.
 */
export default function PetalFall({ density = 1 }: { density?: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const [falling, setFalling] = useState<Falling>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let petals: HTMLCanvasElement[] | null = null;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        petals ??= PETAL_COLORS.map(paintPetal);
        const base = window.innerWidth < 761 ? 12 : 24;
        setFalling({ petals, count: Math.round(base * density) });
      } else {
        setFalling(null);
      }
    }, { rootMargin: "120px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [density]);

  return (
    <div ref={holder} className="petal-fall" aria-hidden="true">
      {falling && (
        <Snowfall
          images={falling.petals}
          snowflakeCount={falling.count}
          radius={[18, 32]}
          speed={[0.6, 1.5]}
          wind={[-0.4, 0.9]}
          rotationSpeed={[-1.4, 1.4]}
          opacity={[0.45, 0.9]}
          enable3DRotation
        />
      )}
    </div>
  );
}
