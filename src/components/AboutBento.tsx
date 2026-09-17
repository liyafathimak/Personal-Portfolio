"use client";

import React from "react";
import { Lightbulb, TrendingUp, Users, Calendar, Sparkles, BookOpen, Coffee } from "lucide-react";

const EXPLORING_AREAS = [
  {
    icon: "💡",
    title: "Product & Business Thinking",
    desc: "Understanding how to turn user problems into practical products, sketching user flows, and exploring startup concepts.",
    tag: "Product",
  },
  {
    icon: "📢",
    title: "Marketing & Campus Outreach",
    desc: "Creating event posters, writing copy, and driving student engagement as part of the IEDC marketing team.",
    tag: "Marketing",
  },
  {
    icon: "🎪",
    title: "Hackathons & Event Support",
    desc: "Helping coordinate campus hackathons, participant check-ins, and event schedules as part of the IIC team.",
    tag: "Events",
  },
  {
    icon: "💻",
    title: "Hands-on Tech & Problem Solving",
    desc: "Studying core CS subjects (Data Structures, Databases) and building creative web projects like 3D Onam Pookalam.",
    tag: "Tech",
  },
];

export default function AboutBento() {
  return (
    <section id="about" className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b-2 border-black dark:border-neutral-700 pb-2">
          <h2 className="font-pixel text-xl sm:text-2xl font-bold text-black dark:text-white">
            ABOUT ME
          </h2>
          <span className="font-mono-custom text-xs text-neutral-500">
            [ Student Journey ]
          </span>
        </div>

        {/* Simple Student Story & Exploring Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left Bio Card */}
          <div className="md:col-span-5 p-4 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="font-mono-custom text-xs font-bold text-[#ff6b6b] dark:text-[#f87171]">
                // WHO I AM
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans-custom">
                I'm a 2nd-year B.Tech Computer Science student at <strong>MES College of Engineering</strong>, Kuttippuram. Having pursued <strong>Computer Science &amp; Mathematics</strong> in higher secondary, I enjoy both technical problem-solving and the <strong>business &amp; product side of technology</strong>.
              </p>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans-custom">
                On campus, I contribute to the marketing team at <strong>IEDC</strong>, assist in organizing innovation events with the <strong>IIC team</strong>, and volunteer for community workshops.
              </p>
            </div>

            {/* Quick Education Stamp */}
            <div className="p-2.5 bg-[#fefce8] dark:bg-[#232328] border border-black/20 dark:border-neutral-700 text-xs font-mono-custom space-y-1">
              <div className="flex justify-between font-bold text-black dark:text-white">
                <span>🎓 Academic Background</span>
                <span className="text-[#22c55e]">Distinction</span>
              </div>
              <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                100% SSLC Distinction • 92% Higher Secondary (CS-Maths Stream) • DCA Certified
              </p>
            </div>
          </div>

          {/* Right: What I'm Exploring */}
          <div className="md:col-span-7 p-4 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-neutral-700 pb-2">
              <span className="font-mono-custom text-xs font-bold text-black dark:text-white">
                ✨ What I'm Currently Exploring
              </span>
              <span className="font-mono-custom text-[10px] text-neutral-500">
                Interests &amp; Learning
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EXPLORING_AREAS.map((item) => (
                <div
                  key={item.title}
                  className="p-2.5 bg-neutral-50 dark:bg-[#222228] border border-black/15 dark:border-neutral-700 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-black dark:text-white">
                    <span className="flex items-center gap-1.5">
                      <span>{item.icon}</span>
                      <span>{item.title}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Roles Bar */}
            <div className="pt-2 border-t border-black/10 dark:border-neutral-700 flex flex-wrap gap-1.5 text-[11px] font-mono-custom text-neutral-600 dark:text-neutral-400">
              <span className="font-bold text-neutral-500 self-center">Campus Involvements:</span>
              <span className="px-1.5 py-0.2 bg-[#ffd028]/40 text-black border border-black/30 font-semibold">IEDC Marketing Team</span>
              <span className="px-1.5 py-0.2 bg-[#a7f3d0]/60 text-black border border-black/30 font-semibold">IIC Team</span>
              <span className="px-1.5 py-0.2 bg-[#fecdd3]/60 text-black border border-black/30 font-semibold">WIT Volunteer ('26)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
