"use client";

import React, { useState } from "react";
import { Calendar, MapPin, Award, CheckCircle, ChevronDown, ChevronUp, Sparkles, BookOpen, Users, Compass, Briefcase } from "lucide-react";
import { sound } from "@/utils/sound";

interface Milestone {
  year: string;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  keyPoints: string[];
  tags: string[];
  callout?: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2026",
    badge: "Campus Teams & Volunteering",
    badgeColor: "#FF6B6B",
    title: "Joined IEDC Marketing, IIC Team & WIT Volunteering",
    subtitle: "IEDC MESCE • IIC MESCE • MATRICS Operations • TinkerHub WIT",
    location: "Kuttippuram & Calicut, Kerala",
    description:
      "Started active participation in college activities in 2026: handling marketing and event flyers at IEDC MESCE, supporting hackathon logistics as part of the IIC team, contributing to MATRICS CSE, and volunteering with TinkerHub WIT.",
    keyPoints: [
      "Joined IEDC MESCE marketing team handling event publicity and social media content.",
      "Part of the IIC team assisting in college hackathons and innovation challenges.",
      "Volunteering at TinkerHub WIT 'Build Her' bootcamp workshops.",
    ],
    tags: ["IEDC Marketing Team", "IIC Team", "MATRICS CSE", "WIT Volunteer"],
    callout: "Started active campus team activities and community volunteering in 2026 🚀",
  },
  {
    year: "2025",
    badge: "Engineering Journey",
    badgeColor: "#FFD028",
    title: "Commenced B.Tech in Computer Science & Engineering",
    subtitle: "MES College of Engineering, Kuttippuram (KTU)",
    location: "Malappuram, Kerala",
    description:
      "Embarked on undergraduate engineering studies under APJ Abdul Kalam Technological University, building strong fundamentals in Computer Science, programming, and mathematics.",
    keyPoints: [
      "Admitted to B.Tech CSE at MES College of Engineering.",
      "Focused on core academic foundations in engineering and problem solving.",
    ],
    tags: ["B.Tech CSE", "KTU University", "Engineering Undergrad"],
    callout: "Started B.Tech CSE undergraduate journey at MESCE ⚡",
  },
  {
    year: "2024",
    badge: "Higher Secondary (CS-Maths)",
    badgeColor: "#4ADE80",
    title: "92% Higher Secondary Distinction (CS-Maths) & DCA",
    subtitle: "Computer Science & Mathematics Stream • Diploma in Computer Application • Research Paper",
    location: "Kerala, India",
    description:
      "Graduated Higher Secondary in the Computer Science and Mathematics stream with 92% distinction, completed a Diploma in Computer Applications (DCA), and co-authored a student research paper on QR-based digital yearbooks.",
    keyPoints: [
      "Secured 92% distinction in Higher Secondary board exams (CS-Maths Stream).",
      "Completed DCA certification covering database and computing fundamentals.",
      "Co-authored student research paper on QR code-based digital yearbook systems.",
    ],
    tags: ["92% Distinction", "CS-Maths Stream", "DCA Certified", "Research Paper"],
    callout: "Completed Higher Secondary in CS-Maths stream with distinction 📄",
  },
  {
    year: "2022",
    badge: "Secondary School (SSLC)",
    badgeColor: "#60A5FA",
    title: "Secondary School Graduation (SSLC) — 100% Distinction",
    subtitle: "SSLC Board Examinations",
    location: "Kerala, India",
    description:
      "Completed secondary schooling with a perfect 100% distinction record across all subjects, building early enthusiasm for computer science and mathematics.",
    keyPoints: [
      "Secured 100% full academic distinction across all board exam subjects.",
      "Participated actively in school science exhibitions and math clubs.",
    ],
    tags: ["100% Distinction", "SSLC Board", "Academic Foundation"],
    callout: "Completed SSLC with 100% full distinction 🌟",
  },
];

export default function Timeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    sound.playClick();
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="journey" className="py-6 sm:py-8 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Section Title */}
        <div className="flex items-center justify-between border-b-2 border-black dark:border-neutral-700 pb-2">
          <h2 className="font-pixel text-xl sm:text-2xl font-bold text-black dark:text-white">
            TIMELINE &amp; EDUCATION
          </h2>
          <div className="font-mono-custom text-xs text-neutral-500">
            [ 2022 — Present ]
          </div>
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative pl-6 sm:pl-8 space-y-3.5 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-black dark:before:bg-neutral-700 before:border-r before:border-dashed before:border-neutral-400">
          {MILESTONES.map((m, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div key={m.year} className="relative group">
                {/* Pixel Node Checkpoint on the line */}
                <div
                  className="absolute -left-6 sm:-left-8 top-3 w-6 h-6 sm:w-8 sm:h-8 bg-white dark:bg-neutral-900 border-2 border-black dark:border-white brutal-shadow-sm flex items-center justify-center font-pixel text-[11px] sm:text-xs font-bold text-black dark:text-white cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => toggleExpand(idx)}
                  style={{ backgroundColor: isExpanded ? m.badgeColor : undefined, color: isExpanded ? "#000" : undefined }}
                >
                  {m.year.slice(2)}
                </div>

                {/* Milestone Content Card */}
                <div
                  className={`bg-white dark:bg-[#1a1a1e] brutal-border transition-all duration-200 cursor-pointer ${
                    isExpanded ? "brutal-shadow-dark ring-2 ring-black dark:ring-white/50" : "brutal-shadow-sm hover:brutal-shadow"
                  }`}
                  onClick={() => toggleExpand(idx)}
                >
                  {/* Card Header Bar */}
                  <div className="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 dark:border-neutral-800">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-pixel text-sm sm:text-base font-bold text-black dark:text-[#ffd028]">
                          {m.year}
                        </span>
                        <span
                          className="px-1.5 py-0.2 font-mono-custom text-[10px] font-bold text-black border border-black"
                          style={{ backgroundColor: m.badgeColor }}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-black dark:text-white">
                        {m.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-neutral-600 dark:text-neutral-400 font-mono-custom">
                        <span className="flex items-center gap-1">
                          <Compass className="w-3 h-3 text-[#3b82f6]" />
                          {m.subtitle}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#ff6b6b]" />
                          {m.location}
                        </span>
                      </div>
                    </div>

                    <button
                      className="self-end sm:self-center p-1 bg-neutral-100 dark:bg-neutral-800 border border-black dark:border-neutral-700"
                      aria-label={isExpanded ? "Collapse Milestone" : "Expand Milestone"}
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="p-3 sm:p-4 bg-[#fbfbf9]/60 dark:bg-[#151518] space-y-2.5 animate-fadeIn">
                      <p className="text-xs sm:text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                        {m.description}
                      </p>

                      {/* Key bullet achievements */}
                      <div className="space-y-1">
                        <div className="font-mono-custom text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                          Highlights:
                        </div>
                        <div className="space-y-0.5">
                          {m.keyPoints.map((point, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                              <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Handwritten callout */}
                      {m.callout && (
                        <div className="p-2 bg-[#fef08a] dark:bg-[#2e2a14] text-black dark:text-[#fef08a] border border-black dark:border-neutral-700 font-handwritten text-base rotate-0.5">
                          📌 {m.callout}
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 pt-1 border-t border-neutral-200 dark:border-neutral-800">
                        {m.tags.map((t) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.2 bg-white dark:bg-neutral-800 font-mono-custom text-[10px] border border-neutral-300 dark:border-neutral-700"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
