"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Moon, Sun, FileText, Sparkles, Menu, X } from "lucide-react";
import { sound } from "@/utils/sound";

interface NavbarProps {
  onOpenResume: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ onOpenResume, isDarkMode, onToggleTheme }: NavbarProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    sound.enabled = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "journey", "work", "community", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Journey", href: "#journey", id: "journey" },
    { name: "Work", href: "#work", id: "work" },
    { name: "Community", href: "#community", id: "community" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  const handleNavClick = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    sound.playToggle(next);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-2 sm:px-6 py-2.5 bg-[#fbfbf9]/95 dark:bg-[#121214]/95 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm transition-all duration-150">
        <div className="flex items-center justify-between px-3.5 py-2">
          {/* Left: Mac Window Traffic Lights & Branding */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span
                onClick={() => {
                  sound.playPop();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-3 h-3 rounded-full bg-[#ff5f56] border border-black hover:scale-110 transition-transform cursor-pointer"
                title="Top"
              />
              <span
                onClick={() => {
                  sound.playPop();
                  onToggleTheme();
                }}
                className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black hover:scale-110 transition-transform cursor-pointer"
                title="Toggle Theme"
              />
              <span
                onClick={() => {
                  sound.playSuccess();
                  onOpenResume();
                }}
                className="w-3 h-3 rounded-full bg-[#27c93f] border border-black hover:scale-110 transition-transform cursor-pointer"
                title="View Resume"
              />
            </div>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                sound.playPop();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-1.5 font-pixel text-xs sm:text-sm font-bold tracking-tight text-black dark:text-white group"
            >
              <span className="text-[#ffd028] text-base group-hover:rotate-12 transition-transform inline-block">⚡</span>
              <span>LIYA.DEV</span>
            </a>

            <div className="hidden lg:flex items-center gap-1.5 pl-2 border-l border-neutral-300 dark:border-neutral-700">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] status-dot-pulse" />
              <span className="font-mono-custom text-[11px] text-neutral-600 dark:text-neutral-400">
                Kerala, IN • KTU CSE '28
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#f4f4f2] dark:bg-[#222228] p-1 border border-black dark:border-neutral-700">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-1 font-mono-custom text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#ffd028] text-black border border-black shadow-[2px_2px_0px_#111]"
                      : "text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-white/50"
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Sound, Theme, Resume */}
          <div className="flex items-center gap-2">
            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="p-1.5 bg-[#f4f4f2] dark:bg-[#222228] border border-black dark:border-neutral-700 hover:bg-[#ffd028] dark:hover:bg-[#ffd028] dark:hover:text-black transition-colors"
              title={soundEnabled ? "Mute Sound (Web Audio FX)" : "Unmute Sound"}
              aria-label="Sound Toggle"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-neutral-400" />}
            </button>

            {/* Dark / Light Toggle */}
            <button
              onClick={() => {
                sound.playToggle(!isDarkMode);
                onToggleTheme();
              }}
              className="p-1.5 bg-[#f4f4f2] dark:bg-[#222228] border border-black dark:border-neutral-700 hover:bg-[#ffd028] dark:hover:bg-[#ffd028] dark:hover:text-black transition-colors"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Theme Toggle"
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-yellow-400" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Resume Button */}
            <button
              onClick={() => {
                sound.playSuccess();
                onOpenResume();
              }}
              className="px-2.5 sm:px-3 py-1 bg-[#ffd028] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-1.5 bg-neutral-100 dark:bg-neutral-800 border border-black dark:border-neutral-700"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-black dark:border-neutral-700 bg-[#fbfbf9] dark:bg-[#1a1a1e] p-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-3 py-2 font-mono-custom text-xs font-bold brutal-border bg-white dark:bg-neutral-800 hover:bg-[#ffd028] hover:text-black transition-colors"
                >
                  ⚡ {link.name}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                sound.playSuccess();
                onOpenResume();
              }}
              className="w-full mt-2 py-2 bg-[#ffd028] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
