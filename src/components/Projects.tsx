"use client";

import React from "react";
import { Folder, ExternalLink, Sparkles, BookOpen, Eye } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { sound } from "@/utils/sound";
import { ProjectData } from "./ProjectModal";
import ProjectVisual from "./ProjectVisual";

interface ProjectsProps {
  onSelectProject: (project: ProjectData) => void;
}

const PROJECTS: ProjectData[] = [
  {
    id: "digital-pookalam",
    title: "Digital Pookalam (3D Web Canvas)",
    category: "Creative Tech",
    tagline: "Interactive 3D Onam floral mandala made with WebGL & Canvas",
    description:
      "A creative web project built during an exploratory technology workshop at TinkerSpace Calicut, turning traditional Kerala Onam floral patterns into interactive 3D geometry.",
    longDescription:
      "Built at TinkerSpace Calicut, Digital Pookalam was an experiment in creative coding. It uses HTML5 Canvas and 3D math to generate concentric petal patterns that users can interact with, rotate, and export.",
    tags: ["Three.js", "WebGL", "HTML5 Canvas", "JavaScript", "Math Geometry"],
    features: [
      "Procedural concentric floral rings created with trigonometry",
      "Interactive lighting, camera rotation, and color customizer",
      "Built and showcased during a maker workshop at TinkerSpace Calicut",
    ],
    metrics: [
      { label: "Rendering", value: "60 FPS WebGL" },
      { label: "Design", value: "Procedural Floral" },
    ],
    githubUrl: "https://github.com/liyafathimak/Digital-Pookalam",
  },
  {
    id: "qr-digital-yearbook",
    title: "QR Code-Based Digital Yearbooks (Research)",
    category: "Research Paper",
    tagline: "Co-authored research on connecting school yearbooks with digital profiles",
    description:
      "A student research paper exploring how school and college yearbooks can integrate dynamic QR codes to give alumni living multimedia profiles.",
    longDescription:
      "Co-authored during higher secondary schooling, this paper investigates modernizing static paper yearbooks by attaching unique dynamic QR codes that open alumni portfolios and class retrospectives on mobile devices.",
    tags: ["Research Paper", "QR Systems", "Mobile Integration", "School Project"],
    features: [
      "Architecture connecting physical print media to cloud profiles",
      "Cost analysis showing reduced print pages for educational institutions",
      "Presented and co-authored as an academic research paper",
    ],
    metrics: [
      { label: "Format", value: "Co-authored Paper" },
      { label: "Focus", value: "Digital Memorabilia" },
    ],
    githubUrl: "https://github.com/liyafathimak",
  },
];

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="py-6 sm:py-8 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b-2 border-black dark:border-neutral-700 pb-2">
          <div>
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-black dark:text-white">
              THINGS I'VE BUILT &amp; EXPLORED
            </h2>
          </div>
          <span className="font-mono-custom text-xs text-neutral-500">
            [ Student Projects ]
          </span>
        </div>

        {/* 2-Project Clean Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm flex flex-col justify-between group hover:border-black transition-all"
            >
              {/* Header */}
              <div className="p-3 bg-neutral-50 dark:bg-[#25252c] border-b border-black/15 dark:border-neutral-700 flex justify-between items-center text-xs font-mono-custom">
                <span className="font-bold text-neutral-800 dark:text-neutral-200">
                  #{idx + 1} // {project.category}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 bg-white dark:bg-neutral-800 border border-black/20">
                  {project.tags[0]}
                </span>
              </div>

              {/* Body */}
              <div className="p-4 space-y-2.5 flex-1">
                <h3 className="font-pixel text-base font-bold text-black dark:text-white">
                  {project.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono-custom text-[10px] border border-neutral-300 dark:border-neutral-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-3 bg-neutral-50 dark:bg-[#202026] border-t border-black/10 dark:border-neutral-700 flex justify-between items-center text-xs font-mono-custom">
                <button
                  onClick={() => {
                    sound.playPop();
                    onSelectProject(project);
                  }}
                  className="px-3 py-1 bg-[#ffd028] text-black font-bold brutal-border text-xs hover:bg-[#ffc800]"
                >
                  Details ↗
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playClick()}
                    className="p-1 text-black dark:text-white hover:text-[#3b82f6]"
                    title="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
