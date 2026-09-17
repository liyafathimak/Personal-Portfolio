"use client";

import React from "react";
import { X, ExternalLink, Sparkles, Layers, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { sound } from "@/utils/sound";
import ProjectVisual from "./ProjectVisual";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  image?: string;
  tags: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div
        className="relative w-full max-w-3xl my-auto bg-[#fbfbf9] dark:bg-[#1a1a1e] text-[#121214] dark:text-[#f3f4f6] brutal-border-thick brutal-shadow-lg rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mac OS Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#a7f3d0] dark:bg-[#1e293b] border-b-2 border-[#121214] dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#121214] cursor-pointer inline-block" onClick={onClose} />
            <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#121214] inline-block" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#121214] inline-block" />
            <span className="ml-3 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-neutral-200">
              project_details://{project.id}
            </span>
          </div>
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

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[78vh] overflow-y-auto paper-canvas space-y-6">
          {/* Schematic Banner with brutalist border (Zero Images) */}
          <div className="relative w-full h-56 sm:h-64 brutal-border bg-neutral-900 overflow-hidden">
            <ProjectVisual projectId={project.id} category={project.category} />
          </div>

          {/* Title & Tagline */}
          <div>
            <h2 className="font-pixel text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white">
              {project.title}
            </h2>
            <p className="font-handwritten text-xl text-[#ff6b6b] dark:text-[#f87171] mt-1">
              "{project.tagline}"
            </p>
          </div>

          {/* Metrics if any */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="bg-white dark:bg-neutral-800 p-3 brutal-border text-center">
                  <div className="font-pixel text-lg text-black dark:text-[#ffd028]">{m.value}</div>
                  <div className="font-mono-custom text-[11px] text-neutral-600 dark:text-neutral-400 uppercase mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Deep Overview */}
          <div className="bg-white/90 dark:bg-neutral-800/90 p-4 sm:p-5 brutal-border space-y-2">
            <div className="flex items-center gap-2 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <Layers className="w-4 h-4" />
              <span>Project Architecture &amp; Purpose</span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
              {project.longDescription}
            </p>
          </div>

          {/* Key Highlights / Features */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <Sparkles className="w-4 h-4" />
              <span>Key Features &amp; Engineering Highlights</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/70 dark:bg-neutral-800/70 p-2.5 brutal-border text-xs">
                  <span className="text-[#22c55e] font-bold">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Tags */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono-custom text-xs font-bold uppercase tracking-wider text-black dark:text-[#ffd028]">
              <Cpu className="w-4 h-4" />
              <span>Technology Stack</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-[#fef08a] dark:bg-neutral-700 font-mono-custom text-xs font-bold border border-black dark:border-neutral-500 text-black dark:text-neutral-100"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-neutral-100 dark:bg-[#202024] border-t-2 border-[#121214] dark:border-neutral-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="px-3.5 py-2 bg-white dark:bg-neutral-800 text-black dark:text-white font-mono-custom font-bold text-xs brutal-btn flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="px-3.5 py-2 bg-[#ffd028] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Interactive Demo</span>
              </a>
            )}
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-4 py-2 bg-neutral-200 dark:bg-neutral-700 text-black dark:text-white font-mono-custom font-bold text-xs brutal-btn"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
