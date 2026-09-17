"use client";

import React from "react";
import { Flag, Sparkles, Heart } from "lucide-react";

const CAMPUS_ROLES = [
  {
    name: "IEDC MESCE (Innovation Cell)",
    role: "Marketing & Content Team",
    period: "2026 – Present",
    color: "#ffd028",
    desc: "Handling student outreach, campaign flyers, social media content, and event promotion for startup pitch sessions and entrepreneurship workshops across campus.",
  },
  {
    name: "IIC MESCE (Institution's Innovation Council)",
    role: "IIC Team (Events & Logistics)",
    period: "2026 – Present",
    color: "#a7f3d0",
    desc: "Assisting in venue management, participant check-ins, and coordination for college hackathons, innovation challenges, and mentor sessions.",
  },
  {
    name: "MATRICS CSE Association",
    role: "Department Operations Member",
    period: "2026 – Present",
    color: "#fed7aa",
    desc: "Assisting the Computer Science Department with event logistics for technical symposiums, coding challenges, and student orientation sessions.",
  },
  {
    name: "TinkerHub Women in Tech (WIT)",
    role: "Community Volunteer",
    period: "2026 – Present",
    color: "#fecdd3",
    desc: "Volunteering at TinkerSpace Calicut for the 'Build Her' bootcamp, supporting hands-on peer sessions for women entering engineering.",
  },
];

export default function Community() {
  return (
    <section id="community" className="py-6 sm:py-8 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b-2 border-black dark:border-neutral-700 pb-2">
          <h2 className="font-pixel text-xl sm:text-2xl font-bold text-black dark:text-white">
            CAMPUS &amp; COMMUNITY
          </h2>
          <span className="font-mono-custom text-xs text-neutral-500">
            [ Teams &amp; Involvements ]
          </span>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CAMPUS_ROLES.map((item) => (
            <div
              key={item.name}
              className="p-3.5 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-2 py-0.5 font-mono-custom text-[10px] font-bold border border-black text-black"
                  style={{ backgroundColor: item.color }}
                >
                  {item.period}
                </span>
                <span className="font-mono-custom text-[10px] text-neutral-500 font-bold">
                  {item.name.split("(")[0]}
                </span>
              </div>

              <h3 className="font-pixel text-sm font-bold text-black dark:text-white pt-0.5">
                {item.role}
              </h3>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans-custom">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
