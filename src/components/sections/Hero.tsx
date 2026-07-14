"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import { ArrowDown, Mail, Download } from "lucide-react";

export function Hero() {
  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: elRect - bodyRect - offset,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: elRect - bodyRect - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 sm:px-6 lg:px-8 pt-16"
    >
      {/* Premium background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-slate-950 to-slate-950" />
      <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-accent-primary/10 blur-[80px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent-secondary/10 blur-[80px] animate-pulse-slow" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] opacity-60" />

      <div className="relative z-10 max-w-4xl text-center space-y-8">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-violet-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500"></span>
          </span>
          <span>Open for Internships & Full-time Roles</span>
        </motion.div>

        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mx-auto relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-accent-secondary/50 shadow-[0_0_20px_rgba(6,182,212,0.15)] bg-slate-900"
        >
          <Image
            src={profileData.avatarUrl}
            alt={profileData.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 640px) 128px, 144px"
          />
        </motion.div>

        {/* Hero Title */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg font-mono font-medium text-accent-secondary tracking-wide uppercase"
          >
            Hi, my name is
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            {profileData.name}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl font-bold tracking-tight text-gray-400 sm:text-4xl md:text-5xl"
          >
            I build software for the{" "}
            <span className="bg-gradient-to-r from-accent-primary via-violet-400 to-accent-secondary bg-clip-text text-transparent">
              connected web.
            </span>
          </motion.h2>
        </div>

        {/* Short Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg md:text-xl leading-relaxed"
        >
          {profileData.shortBio}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
        >
          <button
            onClick={handleScrollToContact}
            className="group flex w-full sm:w-auto items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary hover:from-accent-hover hover:to-accent-secondary px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 focus:outline-none"
          >
            <Mail size={16} />
            <span>Contact Me</span>
          </button>
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full sm:w-auto items-center justify-center space-x-2 rounded-xl border border-gray-800 bg-slate-900/50 hover:bg-slate-900 hover:border-gray-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none backdrop-blur-sm"
          >
            <Download size={16} className="text-gray-400 group-hover:text-white transition-colors" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer text-gray-500 hover:text-white transition-colors flex flex-col items-center space-y-1.5"
        onClick={handleScrollToAbout}
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
