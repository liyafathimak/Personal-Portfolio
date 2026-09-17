"use client";

import React, { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  char: string;
  size: number;
}

const PIXEL_CHARS = ["✦", "★", "◆", "▲", "●", "✶"];
const COLORS = ["#FFD028", "#FF6B6B", "#4ADE80", "#60A5FA", "#C084FC"];

export default function CursorTrail() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    // Disable on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      setIsEnabled(false);
      return;
    }

    let idCounter = 0;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 35) return; // Throttle particle creation
      lastTime = now;

      const randomChar = PIXEL_CHARS[Math.floor(Math.random() * PIXEL_CHARS.length)];
      const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const randomSize = Math.floor(Math.random() * 8) + 12;

      const newParticle: Particle = {
        id: ++idCounter,
        x: e.clientX,
        y: e.clientY + window.scrollY,
        color: randomColor,
        char: randomChar,
        size: randomSize,
      };

      setParticles((prev) => [...prev.slice(-15), newParticle]);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const cleanupInterval = setInterval(() => {
      setParticles((prev) => (prev.length > 0 ? prev.slice(1) : prev));
    }, 80);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(cleanupInterval);
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p, index) => {
        const opacity = (index + 1) / particles.length;
        return (
          <span
            key={p.id}
            className="absolute font-pixel select-none transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
            style={{
              left: `${p.x}px`,
              top: `${p.y - (typeof window !== "undefined" ? window.scrollY : 0)}px`,
              color: p.color,
              fontSize: `${p.size}px`,
              opacity: opacity * 0.85,
              textShadow: `1px 1px 0px #121214`,
            }}
          >
            {p.char}
          </span>
        );
      })}
    </div>
  );
}
