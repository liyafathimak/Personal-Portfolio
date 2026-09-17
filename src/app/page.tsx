"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutBento from "@/components/AboutBento";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorTrail from "@/components/CursorTrail";
import ResumeModal from "@/components/ResumeModal";
import ProjectModal, { ProjectData } from "@/components/ProjectModal";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  // Strictly default to white theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("liya_theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
      localStorage.setItem("liya_theme", "light");
    }
  }, []);

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("liya_theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("liya_theme", "light");
      }
      return next;
    });
  };

  return (
    <div className="paper-canvas min-h-screen text-[#111827] dark:text-[#f3f4f6] transition-colors duration-200 selection:bg-[#ffd028] selection:text-black">
      {/* Retro Pixel Cursor Trail */}
      <CursorTrail />

      {/* Top Mac Window Navigation Bar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Canvas */}
      <main className="relative z-10 space-y-2">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <AboutBento />
        <Timeline />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Community />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
