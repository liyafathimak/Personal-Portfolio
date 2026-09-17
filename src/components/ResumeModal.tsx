"use client";

import React from "react";
import { X, Download, Printer, ExternalLink, Mail, MapPin, Award, BookOpen, Briefcase } from "lucide-react";
import { sound } from "@/utils/sound";
import confetti from "canvas-confetti";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    sound.playSuccess();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div
        className="relative w-full max-w-3xl my-auto bg-[#ffffff] dark:bg-[#1a1a1e] text-[#111827] dark:text-[#f3f4f6] brutal-border-thick brutal-shadow-lg rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#ffd028] dark:bg-[#26262b] border-b-2 border-[#111827] dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-black cursor-pointer inline-block" onClick={onClose} />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-black inline-block" />
            <span className="ml-2 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-neutral-200">
              liya_fathima_resume.pdf
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-2.5 py-1 bg-white dark:bg-neutral-800 text-xs font-mono-custom font-bold brutal-border brutal-shadow-sm flex items-center gap-1.5 hover:bg-neutral-100"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1 hover:bg-black/10 dark:hover:bg-white/10 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper Body */}
        <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto paper-canvas space-y-5 text-xs">
          {/* Header Info */}
          <div className="border-b-2 border-dashed border-neutral-300 dark:border-neutral-700 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h1 className="font-pixel text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white">
                  LIYA FATHIMA K
                </h1>
                <p className="font-handwritten text-lg text-neutral-700 dark:text-neutral-300">
                  Computer Science Student • Marketing &amp; Innovation Team • Product Enthusiast
                </p>
              </div>
              <div className="font-mono-custom text-[11px] space-y-0.5 text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#ff6b6b]" />
                  <span>Kerala, India</span>
                </div>
                <div className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-[#3b82f6]" />
                  <a href="mailto:liyaafaathi@gmail.com" className="hover:underline">liyaafaathi@gmail.com</a>
                </div>
                <div className="flex items-center gap-1">
                  <ExternalLink className="w-3 h-3 text-[#22c55e]" />
                  <a href="https://linkedin.com/in/liya-fathima-k-b635a2375" target="_blank" rel="noreferrer" className="hover:underline">
                    in/liya-fathima-k-b635a2375
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Campus Involvements (Started in 2026) */}
          <section className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Campus Involvements &amp; Teams</span>
            </div>
            <div className="space-y-2 pl-3 border-l-2 border-black dark:border-neutral-700">
              <div className="bg-white/90 dark:bg-neutral-800/90 p-3 brutal-border space-y-1">
                <div className="flex justify-between items-start flex-wrap gap-1">
                  <h4 className="font-bold text-xs sm:text-sm">Marketing &amp; Content Team</h4>
                  <span className="font-mono-custom text-[10px] bg-[#ffd028] px-1.5 py-0.2 border border-black text-black font-bold">IEDC MESCE • 2026–Present</span>
                </div>
                <p className="text-[11px] text-neutral-700 dark:text-neutral-300">
                  Handling promotional campaigns, poster distribution, and student outreach for entrepreneurship summits and startup pitching sessions across campus.
                </p>
              </div>

              <div className="bg-white/90 dark:bg-neutral-800/90 p-3 brutal-border space-y-1">
                <div className="flex justify-between items-start flex-wrap gap-1">
                  <h4 className="font-bold text-xs sm:text-sm">IIC Team Member (Events &amp; Logistics)</h4>
                  <span className="font-mono-custom text-[10px] bg-[#a7f3d0] px-1.5 py-0.2 border border-black text-black font-bold">IIC MESCE • 2026–Present</span>
                </div>
                <p className="text-[11px] text-neutral-700 dark:text-neutral-300">
                  Assisting in operations and participant logistics for innovation hackathons, workshops, and prototype showcases.
                </p>
              </div>

              <div className="bg-white/90 dark:bg-neutral-800/90 p-3 brutal-border space-y-1">
                <div className="flex justify-between items-start flex-wrap gap-1">
                  <h4 className="font-bold text-xs sm:text-sm">Community Volunteer</h4>
                  <span className="font-mono-custom text-[10px] bg-[#fecdd3] px-1.5 py-0.2 border border-black text-black font-bold">TinkerHub WIT • 2026–Present</span>
                </div>
                <p className="text-[11px] text-neutral-700 dark:text-neutral-300">
                  Volunteering at 'Build Her' bootcamp workshops and peer support sessions at TinkerSpace Calicut.
                </p>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Education</span>
            </div>
            <div className="space-y-2 pl-3 border-l-2 border-black dark:border-neutral-700">
              <div className="bg-white/90 dark:bg-neutral-800/90 p-2.5 brutal-border">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-xs">B.Tech in Computer Science and Engineering</h4>
                  <span className="font-mono-custom text-[10px] bg-[#ffd028] px-1.5 py-0.2 border border-black text-black">2025 – Present</span>
                </div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5">MES College of Engineering, Kuttippuram (APJ Abdul Kalam Technological University)</p>
              </div>

              <div className="bg-white/90 dark:bg-neutral-800/90 p-2.5 brutal-border">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-xs">Higher Secondary Education (Computer Science &amp; Mathematics)</h4>
                  <span className="font-mono-custom text-[10px] bg-[#a7f3d0] px-1.5 py-0.2 border border-black text-black">2024</span>
                </div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5">CS-Maths Stream • Scored 92% Distinction • Diploma in Computer Applications (DCA)</p>
              </div>

              <div className="bg-white/90 dark:bg-neutral-800/90 p-2.5 brutal-border">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-xs">Secondary School Examination (SSLC)</h4>
                  <span className="font-mono-custom text-[10px] bg-[#bae6fd] px-1.5 py-0.2 border border-black text-black">2022</span>
                </div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5">Scored 100% Full Distinction</p>
              </div>
            </div>
          </section>

          {/* Research & Publications */}
          <section className="space-y-2">
            <div className="flex items-center gap-1.5 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <Award className="w-3.5 h-3.5" />
              <span>Research Publications</span>
            </div>
            <div className="pl-3 border-l-2 border-black dark:border-neutral-700">
              <div className="bg-white/90 dark:bg-neutral-800/90 p-2.5 brutal-border">
                <div className="font-bold text-xs">QR Code Based Digital Interactive Scalable Yearbooks (Co-authored Paper)</div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5">
                  Researched and proposed modern digital yearbooks linking physical print pages to dynamic cloud profiles using QR codes.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3 bg-neutral-100 dark:bg-[#202024] border-t-2 border-[#111827] dark:border-neutral-700 flex justify-between items-center gap-2">
          <p className="font-handwritten text-base text-neutral-600 dark:text-neutral-400">
            "Learning, exploring, and building!"
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 bg-[#ffd028] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="px-3 py-1.5 bg-white dark:bg-neutral-800 text-black dark:text-white font-mono-custom font-bold text-xs brutal-btn"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
