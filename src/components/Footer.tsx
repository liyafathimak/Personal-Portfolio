"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp, Heart, Terminal, Sparkles, Coffee } from "lucide-react";
import { sound } from "@/utils/sound";
import confetti from "canvas-confetti";

export default function Footer() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour12: true,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setIstTime(timeStr);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    sound.playPop();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHeartClick = () => {
    sound.playSuccess();
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.9 },
      colors: ["#FFD028", "#FF6B6B", "#FF85A2", "#22C55E"],
    });
  };

  return (
    <footer className="mt-8 border-t-2 border-black dark:border-neutral-700 bg-white dark:bg-[#151518] text-[#121214] dark:text-neutral-300">
      {/* Top Status Strip */}
      <div className="border-b border-black dark:border-neutral-700 px-4 py-1.5 bg-[#f4f4f2] dark:bg-[#1a1a1e] font-mono-custom text-[10px] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] status-dot-pulse" />
            <span className="font-bold">STATUS:</span>
            <span className="text-neutral-600 dark:text-neutral-400">Available for Summer Hackathons &amp; Collabs</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
          <span>📍 Calicut, Kerala (IST): <strong className="text-black dark:text-white">{istTime || "11:00 PM"}</strong></span>
          <span className="hidden sm:inline">⚡ MESCE CSE</span>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center justify-between">
          {/* Left Branding */}
          <div className="md:col-span-6 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-lg font-bold text-black dark:text-white">
                LIYA FATHIMA K
              </span>
              <span className="px-1.5 py-0.2 bg-[#ffd028] text-black font-mono-custom text-[9px] font-bold border border-black uppercase">
                v2.6 Neo-Canvas
              </span>
            </div>
            <p className="font-handwritten text-lg text-neutral-600 dark:text-neutral-400">
              "Building technology with heart, community, and continuous curiosity."
            </p>
            <p className="font-mono-custom text-[11px] text-neutral-500">
              MES College of Engineering • Kuttippuram • APJ KTU
            </p>
          </div>

          {/* Center Links */}
          <div className="md:col-span-4 flex flex-wrap gap-3 font-mono-custom text-xs font-bold">
            <a href="https://github.com/liyafathimak" target="_blank" rel="noreferrer" className="hover:text-[#ffd028] underline underline-offset-4">
              GitHub
            </a>
            <a href="https://linkedin.com/in/liya-fathima-k-b635a2375" target="_blank" rel="noreferrer" className="hover:text-[#ffd028] underline underline-offset-4">
              LinkedIn
            </a>
            <a href="mailto:liyaafaathi@gmail.com" className="hover:text-[#ffd028] underline underline-offset-4">
              Email
            </a>
            <a href="https://github.com/liyafathimak/Digital-Pookalam" target="_blank" rel="noreferrer" className="hover:text-[#ffd028] underline underline-offset-4">
              Pookalam 3D
            </a>
          </div>

          {/* Right Back to Top Button */}
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="p-2.5 bg-[#ffd028] hover:bg-[#ffc800] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center gap-1.5"
              title="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="mt-4 pt-4 border-t border-dashed border-neutral-300 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono-custom text-neutral-500">
          <div className="flex items-center gap-1.5">
            <span>Designed &amp; Developed with</span>
            <button onClick={handleHeartClick} className="inline-flex hover:scale-125 transition-transform">
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            </button>
            <span>&amp;</span>
            <Coffee className="w-3 h-3 text-amber-600" />
            <span>Chai by Liya Fathima K</span>
          </div>
          <div>
            © {new Date().getFullYear()} Liya Fathima K.
          </div>
        </div>
      </div>
    </footer>
  );
}
