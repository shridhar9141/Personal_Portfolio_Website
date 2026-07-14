"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { profileData } from "@/data/profile";
import { validateContactForm, ContactFormData, FormErrors } from "@/lib/validations";
import { Mail, Github, Linkedin, MapPin, Send, Loader2, Briefcase, FileCheck, Check, X } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [toast, setToast] = useState<{ type: "success" | "error" | "validation"; message: string } | null>(null);

  // Handle countdown cooldown for duplicate submission prevention
  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [cooldown]);

  const showToast = (type: "success" | "error" | "validation", message: string) => {
    setToast({ type, message });
    const timer = setTimeout(() => {
      setToast(null);
    }, 5000);
    return () => clearTimeout(timer);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Cooldown check
    if (cooldown > 0) {
      showToast("validation", `Please wait ${cooldown}s before sending another message.`);
      return;
    }

    // Check honeypot for spam bots
    if (formData.honeypot) {
      console.warn("Spam detected via honeypot.");
      showToast("success", "✓ Message Sent Successfully"); // Silently drop spam but show success
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      setCooldown(30);
      return;
    }

    const formErrors = validateContactForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      showToast("validation", "⚠ Please Complete All Required Fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setIsSubmitting(false);

      if (response.ok && data.success) {
        showToast("success", "✓ Message Sent Successfully");
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
        setCooldown(30); // 30 seconds duplicate submission prevention
        
        // Smooth scroll to top on success
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 800);
      } else {
        showToast("error", `✕ Failed to Send: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error("Submission error:", error);
      showToast("error", "✕ Failed to Send");
    }
  };

  return (
    <section id="contact" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      {/* Toast Alert Popups */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-8 left-8 z-50 flex items-center space-x-3 rounded-xl border p-4 shadow-2xl backdrop-blur-md max-w-sm text-white ${
              toast.type === "success"
                ? "bg-slate-900/90 border-emerald-500/30"
                : toast.type === "error"
                ? "bg-slate-900/90 border-rose-500/30"
                : "bg-slate-900/90 border-amber-500/30"
            }`}
            role="alert"
          >
            {toast.type === "success" ? (
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <Check size={14} />
              </div>
            ) : toast.type === "error" ? (
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-400">
                <X size={14} />
              </div>
            ) : (
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
                <span className="text-[12px] font-bold">!</span>
              </div>
            )}
            <div className="text-xs sm:text-sm font-semibold tracking-wide">{toast.message}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Get In Touch"
            subtitle="Let's connect! Send a message or reach out via professional networks."
          />
        </AnimatedContainer>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5 items-start">
          {/* Direct Connection Info */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedContainer delay={0.2} direction="right">
              <div className="rounded-2xl border border-gray-800 bg-slate-900/20 p-6 sm:p-8 backdrop-blur-sm space-y-6">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Contact Information
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Feel free to send a direct message via the form or email, and I will get back to you within 24 hours.
                </p>

                <div className="space-y-4 text-sm">
                  {/* Email */}
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
                  >
                    <div className="rounded-lg bg-gray-950 p-2 text-accent-secondary border border-gray-900">
                      <Mail size={16} />
                    </div>
                    <a href={`mailto:shreeshridhar79@gmail.com`} className="font-medium">shreeshridhar79@gmail.com</a>
                  </motion.div>

                  {/* GitHub */}
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
                  >
                    <div className="rounded-lg bg-gray-950 p-2 text-gray-400 border border-gray-900">
                      <Github size={16} />
                    </div>
                    <a href={profileData.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium">
                      GitHub Profile
                    </a>
                  </motion.div>

                  {/* LinkedIn */}
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
                  >
                    <div className="rounded-lg bg-gray-950 p-2 text-accent-primary border border-gray-900">
                      <Linkedin size={16} />
                    </div>
                    <a href={profileData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-medium">
                      LinkedIn Connection
                    </a>
                  </motion.div>

                  {/* Location */}
                  <div className="flex items-center space-x-3 text-gray-400">
                    <div className="rounded-lg bg-gray-950 p-2 text-rose-500 border border-gray-900">
                      <MapPin size={16} />
                    </div>
                    <span className="font-medium">{profileData.location}</span>
                  </div>

                  <div className="h-[1px] bg-gray-800/60 my-6" />

                  {/* Career Status Checklist */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center space-x-3 text-emerald-400 bg-emerald-500/5 px-4 py-2.5 rounded-xl border border-emerald-500/10">
                      <Briefcase size={16} className="animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider font-mono">Open to Internship</span>
                    </div>
                    <div className="flex items-center space-x-3 text-cyan-400 bg-cyan-500/5 px-4 py-2.5 rounded-xl border border-cyan-500/10">
                      <FileCheck size={16} className="animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider font-mono">Open to Full-Time Roles</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedContainer>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-3">
            <AnimatedContainer delay={0.3} direction="left">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-gray-800 bg-slate-900/20 p-6 sm:p-8 backdrop-blur-sm space-y-6"
                noValidate
              >
                {/* Honeypot Spam Blocker (hidden from humans) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                      Your Name
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting || cooldown > 0}
                      className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all ${
                        errors.name ? "border-rose-500/50 focus:ring-rose-500/20" : "border-gray-800 focus:border-gray-700"
                      }`}
                      placeholder="John Doe"
                      required
                    />
                    {errors.name && <p className="text-[11px] text-rose-500">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                      Email Address
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting || cooldown > 0}
                      className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all ${
                        errors.email ? "border-rose-500/50 focus:ring-rose-500/20" : "border-gray-800 focus:border-gray-700"
                      }`}
                      placeholder="john@example.com"
                      required
                    />
                    {errors.email && <p className="text-[11px] text-rose-500">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                    Subject Line
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting || cooldown > 0}
                    className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all ${
                      errors.subject ? "border-rose-500/50 focus:ring-rose-500/20" : "border-gray-800 focus:border-gray-700"
                    }`}
                    placeholder="Project Inquiry / Job Opening"
                    required
                  />
                  {errors.subject && <p className="text-[11px] text-rose-500">{errors.subject}</p>}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                    Message
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting || cooldown > 0}
                    rows={5}
                    className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all ${
                      errors.message ? "border-rose-500/50 focus:ring-rose-500/20" : "border-gray-800 focus:border-gray-700"
                    }`}
                    placeholder="Describe your project, team opportunity or request details..."
                    required
                  />
                  {errors.message && <p className="text-[11px] text-rose-500">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: isSubmitting || cooldown > 0 ? 1 : 1.015 }}
                  whileTap={{ scale: isSubmitting || cooldown > 0 ? 1 : 0.985 }}
                  type="submit"
                  disabled={isSubmitting || cooldown > 0}
                  className="group flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary hover:from-accent-hover hover:to-accent-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                  <span>
                    {isSubmitting
                      ? "Sending..."
                      : cooldown > 0
                      ? `Locked (${cooldown}s)`
                      : "Send Message"}
                  </span>
                </motion.button>
              </form>
            </AnimatedContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
