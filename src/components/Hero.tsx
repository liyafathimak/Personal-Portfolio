"use client";

import React, { useState } from "react";
import { Send, FolderCode, FileText, Heart, Sparkles, Coffee, BookOpen, Smile } from "lucide-react";
import { sound } from "@/utils/sound";
import confetti from "canvas-confetti";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [likes, setLikes] = useState(42);
  const [hasLiked, setHasLiked] = useState(false);

  const handleLike = () => {
    sound.playPop();
    if (!hasLiked) {
      setLikes((h) => h + 1);
      setHasLiked(true);
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { x: 0.7, y: 0.3 },
        colors: ["#FFD028", "#FF6B6B", "#4ADE80", "#60A5FA"],
      });
    }
  };

  return (
    <section className="pt-6 sm:pt-8 pb-6 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Simple Student Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm text-xs font-mono-custom font-medium">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] status-dot-pulse" />
          <span>2nd-Year CS Student @ MESCE (KTU) • IEDC Marketing &amp; IIC Team</span>
        </div>

        {/* Main Student Greeting */}
        <div className="space-y-2">
          <div className="font-handwritten text-xl text-[#ff6b6b] dark:text-[#f87171]">
            hey there! I'm
          </div>
          <h1 className="font-pixel text-4xl sm:text-5xl md:text-6xl font-extrabold text-black dark:text-white tracking-tight">
            LIYA FATHIMA K
          </h1>
          <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-sans-custom leading-relaxed max-w-2xl">
            A Computer Science engineering student exploring <strong>product thinking, marketing, and campus innovation</strong>. Part of the marketing team at <strong>IEDC MESCE</strong>, active in the <strong>IIC team</strong>, and always excited to learn and collaborate.
          </p>
        </div>

        {/* Student Snapshot Card */}
        <div className="p-4 bg-[#fefce8] dark:bg-[#1e1e24] brutal-border brutal-shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono-custom">
          <div>
            <span className="text-neutral-500 block text-[10px] uppercase">College</span>
            <span className="font-bold text-black dark:text-white">MESCE Kuttippuram</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px] uppercase">Branch &amp; Year</span>
            <span className="font-bold text-black dark:text-white">B.Tech CSE (S4)</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px] uppercase">Campus Teams</span>
            <span className="font-bold text-[#ff6b6b]">IEDC Marketing &amp; IIC</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px] uppercase">Higher Sec (92%)</span>
            <span className="font-bold text-[#3b82f6]">CS-Maths Stream</span>
          </div>
        </div>

        {/* Friendly Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href="#projects"
            onClick={() => sound.playClick()}
            className="px-4 py-2 bg-[#ffd028] hover:bg-[#ffc800] text-black font-mono-custom font-bold text-xs sm:text-sm brutal-btn flex items-center gap-1.5"
          >
            <FolderCode className="w-4 h-4" />
            <span>See What I've Done</span>
          </a>

          <a
            href="#contact"
            onClick={() => sound.playClick()}
            className="px-4 py-2 bg-white dark:bg-[#222228] text-black dark:text-white font-mono-custom font-bold text-xs sm:text-sm brutal-btn flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Say Hello 👋</span>
          </a>

          <button
            onClick={() => {
              sound.playSuccess();
              onOpenResume();
            }}
            className="px-3.5 py-2 bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-mono-custom font-bold text-xs brutal-btn flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            onClick={handleLike}
            className="px-3 py-2 bg-[#fff1f2] dark:bg-[#381e24] text-[#e11d48] border border-[#fecdd3] text-xs font-mono-custom font-bold hover:scale-105 transition-transform flex items-center gap-1 ml-auto"
            title="Leave a star!"
          >
            <Heart className={`w-3.5 h-3.5 ${hasLiked ? "fill-[#e11d48]" : ""}`} />
            <span>{likes}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
