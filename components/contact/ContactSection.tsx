"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileDown, Globe, Mail } from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { profile } from "@/constants";
import { useResumeModal } from "../resume/ResumeModal";

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openResumeModal } = useResumeModal();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24"
    >
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-gradient-to-br dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#070B14] p-6 sm:p-8 shadow-sm dark:shadow-[0_24px_60px_-24px_rgba(3,7,18,0.85)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
            >
              Let&apos;s Connect
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
              I&apos;m interested in engineering opportunities, internships,
              robotics/AI collaborations, and building impactful technical
              systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14] px-4 py-3">
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">
                  Direct Email
                </span>
                <Link
                  href={`mailto:${profile.email}`}
                  className="text-blue-700 dark:text-cyan-300 hover:underline break-all"
                >
                  {profile.email}
                </Link>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14] px-4 py-3">
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">
                  Location
                </span>
                <span className="text-slate-800 dark:text-slate-200">
                  {profile.location}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14] px-4 py-3">
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">
                  Live Site
                </span>
                <Link
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-700 dark:text-cyan-300 hover:underline break-all"
                >
                  <Globe className="size-3 shrink-0" />
                  <span>ramkishor.vercel.app</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="size-4" />
                <span>Email Me</span>
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#070B14] text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <Link
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#070B14] text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <GitHubLogoIcon className="size-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5" />
              </Link>

              <Link
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#070B14] text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <LinkedInLogoIcon className="size-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <button
              type="button"
              onClick={openResumeModal}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono border border-blue-500/35 bg-blue-600/10 text-blue-700 dark:text-cyan-300 hover:bg-blue-600/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <FileDown className="size-4" />
              <span>View / Download Resumes (EN · 日本語)</span>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
