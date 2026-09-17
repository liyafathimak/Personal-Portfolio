"use client";

import React, { useState } from "react";
import { Send, Mail, Check, Copy, Heart, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { sound } from "@/utils/sound";
import confetti from "canvas-confetti";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    sound.playSuccess();
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.7 },
      colors: ["#FFD028", "#FF6B6B", "#4ADE80", "#60A5FA"],
    });

    const subject = encodeURIComponent(`[Portfolio Message] From ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:liyaafaathi@gmail.com?subject=${subject}&body=${body}`;

    setSentSuccess(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSentSuccess(false);
    }, 4000);

    window.open(mailtoUrl, "_blank");
  };

  const handleCopyEmail = () => {
    sound.playPop();
    navigator.clipboard.writeText("liyaafaathi@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-6 sm:py-8 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b-2 border-black dark:border-neutral-700 pb-2">
          <h2 className="font-pixel text-xl sm:text-2xl font-bold text-black dark:text-white">
            GET IN TOUCH
          </h2>
          <span className="font-mono-custom text-xs text-neutral-500">
            [ Let's Connect ]
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left: Friendly Contact Form */}
          <div className="md:col-span-7 p-4 sm:p-5 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm space-y-3">
            <div className="space-y-0.5">
              <h3 className="font-pixel text-sm font-bold text-black dark:text-white">
                Leave a Note or Project Idea
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                Want to collaborate on a hackathon, discuss product concepts, or just connect? Send a note!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-3 py-1.5 bg-neutral-50 dark:bg-[#24242b] border border-black dark:border-neutral-700 font-mono-custom text-xs focus:outline-none focus:border-[#ffd028]"
                  required
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full px-3 py-1.5 bg-neutral-50 dark:bg-[#24242b] border border-black dark:border-neutral-700 font-mono-custom text-xs focus:outline-none focus:border-[#ffd028]"
                />
              </div>

              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full px-3 py-2 bg-[#fefce8] dark:bg-[#202025] border border-black dark:border-neutral-700 font-mono-custom text-xs leading-relaxed focus:outline-none focus:border-[#ffd028]"
                required
              />

              <div className="flex items-center justify-between pt-1">
                {sentSuccess ? (
                  <span className="text-xs font-mono-custom text-[#22c55e] font-bold">
                    ✓ Opening email client!
                  </span>
                ) : (
                  <span className="text-[11px] font-mono-custom text-neutral-500">
                    Direct email dispatch
                  </span>
                )}

                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#ffd028] hover:bg-[#ffc800] text-black font-mono-custom font-bold text-xs brutal-btn flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Channels */}
          <div className="md:col-span-5 flex flex-col justify-between p-4 bg-white dark:bg-[#1a1a1e] brutal-border brutal-shadow-sm space-y-3">
            <div className="space-y-2">
              <span className="font-mono-custom text-[11px] font-bold text-neutral-500 uppercase">
                Find Me On
              </span>

              <div className="space-y-2">
                <a
                  href="mailto:liyaafaathi@gmail.com"
                  className="flex items-center justify-between p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-black/20 hover:bg-[#ffd028] hover:text-black transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#ff6b6b]" />
                    <span className="font-mono-custom text-xs font-bold">liyaafaathi@gmail.com</span>
                  </div>
                  <span className="font-mono-custom text-[10px]">Email ↗</span>
                </a>

                <a
                  href="https://linkedin.com/in/liya-fathima-k-b635a2375"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-black/20 hover:bg-[#0077b5] hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <LinkedinIcon className="w-3.5 h-3.5 text-[#0077b5]" />
                    <span className="font-mono-custom text-xs font-bold">LinkedIn</span>
                  </div>
                  <span className="font-mono-custom text-[10px]">Profile ↗</span>
                </a>

                <a
                  href="https://github.com/liyafathimak"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-black/20 hover:bg-black hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span className="font-mono-custom text-xs font-bold">GitHub</span>
                  </div>
                  <span className="font-mono-custom text-[10px]">Repos ↗</span>
                </a>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="w-full py-1.5 bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-mono-custom text-xs font-bold border border-black/20 flex items-center justify-center gap-1.5 hover:bg-neutral-200"
            >
              {isCopied ? <Check className="w-3 h-3 text-[#22c55e]" /> : <Copy className="w-3 h-3" />}
              <span>{isCopied ? "Email Copied!" : "Copy Email Address"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
