"use client";

import React from "react";
import { Sparkles, QrCode, Layers, Cpu, Rocket, Database, Terminal, FileCode, TrendingUp, Users } from "lucide-react";

interface ProjectVisualProps {
  projectId: string;
  category: string;
}

export default function ProjectVisual({ projectId, category }: ProjectVisualProps) {
  if (projectId === "digital-pookalam") {
    return (
      <div className="w-full h-full bg-[#0a0f1d] p-3 flex flex-col items-center justify-center relative overflow-hidden text-neutral-200">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="absolute top-2 left-2.5 font-mono-custom text-[8px] text-[#38bdf8] flex items-center gap-1 z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-ping" />
          <span>RENDER: WEBGL_3D_CANVAS</span>
        </div>
        <div className="absolute top-2 right-2.5 font-mono-custom text-[8px] text-[#facc15] z-10">
          60 FPS // PROCEDURAL
        </div>

        {/* Pure SVG Animated Geometric Mandala */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          <svg className="w-full h-full animate-[spin_20s_linear_infinite]" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#facc15" strokeWidth="1.5" strokeDasharray="4,4" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#ec4899" strokeWidth="2" opacity="0.8" />

            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <g key={`outer-${deg}`} transform={`rotate(${deg} 100 100)`}>
                <ellipse cx="100" cy="25" rx="9" ry="18" fill="#f59e0b" opacity="0.85" />
                <ellipse cx="100" cy="25" rx="5" ry="12" fill="#fde047" />
              </g>
            ))}

            {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => (
              <g key={`mid-${deg}`} transform={`rotate(${deg} 100 100)`}>
                <polygon points="100,45 108,65 92,65" fill="#a855f7" />
              </g>
            ))}

            <circle cx="100" cy="100" r="20" fill="#e11d48" />
            <circle cx="100" cy="100" r="12" fill="#fbbf24" />
            <circle cx="100" cy="100" r="5" fill="#ffffff" />
          </svg>
        </div>

        <div className="absolute bottom-1.5 inset-x-2.5 flex justify-between items-center font-mono-custom text-[8px] text-neutral-400">
          <span>CREATIVE TECH</span>
          <span className="text-[#4ade80]">TINKERSPACE CALICUT</span>
        </div>
      </div>
    );
  }

  if (projectId === "qr-digital-yearbook") {
    return (
      <div className="w-full h-full bg-[#f8fafc] dark:bg-[#15151c] p-3 flex flex-col justify-between border-b border-black dark:border-neutral-700 relative overflow-hidden text-[#111827] dark:text-neutral-200">
        <div className="flex items-center justify-between border-b border-black/15 dark:border-neutral-700 pb-1 font-mono-custom text-[9px]">
          <div className="flex items-center gap-1 font-bold uppercase tracking-wider text-[#3b82f6]">
            <FileCode className="w-3.5 h-3.5" />
            <span>RESEARCH PAPER // BUSINESS &amp; ARCHITECTURE</span>
          </div>
          <span className="px-1.5 py-0.2 bg-black text-white dark:bg-white dark:text-black font-bold">
            VOL. 07
          </span>
        </div>

        <div className="my-1 grid grid-cols-3 gap-1.5 items-center">
          <div className="bg-white dark:bg-neutral-800 p-1.5 brutal-border text-center">
            <QrCode className="w-5 h-5 mx-auto text-black dark:text-white" />
            <div className="font-mono-custom text-[8px] font-bold">Dynamic QR</div>
          </div>
          <div className="text-center font-mono-custom text-[8px] font-bold text-[#22c55e]">
            <span>━━ ☁️ ━━❯</span>
            <div className="text-[7px] text-neutral-500">Cloud Sync</div>
          </div>
          <div className="bg-white dark:bg-neutral-800 p-1.5 brutal-border text-center">
            <Database className="w-5 h-5 mx-auto text-[#3b82f6]" />
            <div className="font-mono-custom text-[8px] font-bold">Alumni DB</div>
          </div>
        </div>

        <div className="bg-[#fef08a]/60 dark:bg-neutral-800/80 p-1.5 border border-black dark:border-neutral-700 font-mono-custom text-[8px] leading-tight">
          <span className="font-bold">Business Outcome: </span>
          <span>Reduces print overhead by 60% with instant cloud profile updates.</span>
        </div>
      </div>
    );
  }

  if (projectId === "venture-launchpad") {
    return (
      <div className="w-full h-full bg-[#18181b] p-3 flex flex-col justify-between text-neutral-200 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-neutral-700 pb-1 font-mono-custom text-[9px]">
          <span className="text-[#ffd028] font-bold flex items-center gap-1">
            <Rocket className="w-3 h-3 text-[#ffd028]" />
            IEDC VENTURE LAUNCHPAD // PRODUCT BLUEPRINT
          </span>
          <span className="px-1.5 py-0.2 bg-[#ffd028] text-black font-bold">
            INCUBATOR
          </span>
        </div>

        <div className="space-y-1.5 py-0.5">
          <div className="bg-[#27272a] p-2 border border-neutral-600 space-y-1">
            <div className="flex justify-between items-center text-[9px] font-mono-custom">
              <span className="font-bold text-white">🚀 Student Founder Pipeline</span>
              <span className="text-[#4ade80]">● Pitch Deck Reviews</span>
            </div>
            <div className="flex gap-1">
              <span className="px-1 py-0.2 bg-[#3f3f46] text-[8px] font-mono-custom text-neutral-300">#MarketFit</span>
              <span className="px-1 py-0.2 bg-[#3f3f46] text-[8px] font-mono-custom text-neutral-300">#Mentorship</span>
              <span className="px-1 py-0.2 bg-[#3f3f46] text-[8px] font-mono-custom text-neutral-300">#IEDC_Incubation</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[8px] font-mono-custom">
            <div className="bg-[#27272a] p-1.5 border border-neutral-700 text-center">
              <div className="font-bold text-[#ffd028]">Campus Startups</div>
              <div className="text-[7px] text-neutral-400">Founder Matching</div>
            </div>
            <div className="bg-[#27272a] p-1.5 border border-neutral-700 text-center">
              <div className="font-bold text-[#4ade80]">Grant Tracking</div>
              <div className="text-[7px] text-neutral-400">Seed Pipeline</div>
            </div>
          </div>
        </div>

        <div className="font-mono-custom text-[8px] text-neutral-400 flex justify-between">
          <span>DOMAIN: PRODUCT STRATEGY</span>
          <span className="text-[#ffd028]">STARTUP ECOSYSTEM</span>
        </div>
      </div>
    );
  }

  // Fallback / mesce-academic-hub
  return (
    <div className="w-full h-full bg-[#121214] p-3 flex flex-col justify-between text-neutral-100 relative overflow-hidden font-mono-custom">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-1 text-[9px]">
        <span className="text-[#38bdf8] font-bold flex items-center gap-1">
          <Terminal className="w-3 h-3" />
          CAMPUS_PORTAL://STUDENT_HUB
        </span>
        <span className="text-[#4ade80]">KTU v2.4</span>
      </div>

      <div className="space-y-1 text-[9px] py-0.5">
        <div className="flex items-center gap-1 text-[#facc15]">
          <span>📁</span>
          <span className="font-bold">/KTU_S4_Computer_Science/</span>
        </div>
        <div className="pl-3 space-y-0.2 text-neutral-300 text-[8px]">
          <div className="flex items-center gap-1">
            <span className="text-[#38bdf8]">📄</span>
            <span>Data_Structures_Module_Notes.pdf</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[#4ade80]">📄</span>
            <span>DBMS_Prev_Year_Question_Banks.pdf</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[#f472b6]">⚡</span>
            <span>IEDC_Hackathon_Registration.sh</span>
          </div>
        </div>
      </div>

      <div className="bg-neutral-800/80 p-1 border border-neutral-700 text-[7px] text-neutral-400 flex justify-between items-center">
        <span>COVERAGE: 100% MODULES</span>
        <span className="text-[#ffd028]">CAMPUS VERIFIED ✓</span>
      </div>
    </div>
  );
}
