"use client";

import React from "react";
import { profileData } from "@/data/profile";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative z-10 border-t border-gray-800 bg-slate-950 py-12 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white tracking-tight">
              <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                {profileData.name}
              </span>
            </h3>
            <p className="text-sm max-w-xs leading-relaxed text-gray-500">
              Electronics & Communication Engineering student pivoting into Full Stack Web Development. Bridging code and hardware.
            </p>
          </div>

          {/* Sitemap Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#hero" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#education" className="hover:text-white transition-colors">Education</a>
            </div>
          </div>

          {/* Socials & Connect */}
          <div className="space-y-4 flex flex-col md:items-end">
            <h4 className="text-sm font-semibold text-gray-200 uppercase tracking-wider self-start md:self-auto">Connect</h4>
            <div className="flex space-x-4">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors p-2 rounded-full bg-white/5 border border-white/10 hover:border-white/20"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors p-2 rounded-full bg-white/5 border border-white/10 hover:border-white/20"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="hover:text-white transition-colors p-2 rounded-full bg-white/5 border border-white/10 hover:border-white/20"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
            <button
              onClick={handleScrollTop}
              className="flex items-center space-x-1.5 text-xs text-accent-secondary hover:text-white transition-colors mt-4 bg-accent-secondary/10 px-3 py-1.5 rounded-full border border-accent-secondary/20"
            >
              <span>Back to top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <p>© {currentYear} {profileData.name}. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
            <a href="/robots.txt" className="hover:underline">Robots</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
