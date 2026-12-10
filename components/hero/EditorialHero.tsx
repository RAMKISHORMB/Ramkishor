"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Mail,
} from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { profile } from "@/constants";
import HolographicIdCard from "../identity-card/HolographicIdCard";
import { useResumeModal } from "../resume/ResumeModal";

export default function EditorialHero() {
  const prefersReducedMotion = useReducedMotion();
  const { openResumeModal } = useResumeModal();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="w-full pt-4 pb-10 sm:pt-8 sm:pb-12 scroll-mt-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Branding, Tagline, Introduction & Actions */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
          className="lg:col-span-6 space-y-5"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-700 dark:text-cyan-400">
            {profile.domainsLine}
          </p>

          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold font-glancyr700 tracking-tight text-slate-900 dark:text-white leading-[1.03]"
            >
              {profile.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-blue-700 dark:text-blue-400 leading-snug max-w-xl">
              &ldquo;{profile.heroTagline}&rdquo;
            </p>
          </div>

          <div className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            <p>{profile.heroDescription}</p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {profile.brandIntro[1]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-mono font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-[0_10px_28px_-10px_rgba(37,99,235,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span>Explore Projects</span>
              <ArrowRight className="size-4" />
            </Link>

            <button
              type="button"
              onClick={openResumeModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-mono font-semibold border border-slate-300 dark:border-blue-500/30 bg-white dark:bg-navy-900 text-slate-900 dark:text-slate-100 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <FileDown className="size-4 text-blue-600 dark:text-cyan-400" />
              <span>Download Resume</span>
            </button>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Mail className="size-4 text-blue-600 dark:text-blue-400" />
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-600 dark:text-slate-400">
            <Link
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1 py-0.5"
            >
              <GitHubLogoIcon className="size-4" />
              <span>GitHub</span>
              <ArrowUpRight className="size-3" />
            </Link>

            <Link
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1 py-0.5"
            >
              <LinkedInLogoIcon className="size-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3" />
            </Link>

            <Link
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1 py-0.5"
            >
              <Mail className="size-4" />
              <span>{profile.email}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right: Digital Engineering ID Card with Animated Lanyard & Real Portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: "easeOut",
          }}
          className="lg:col-span-6"
        >
          <HolographicIdCard />
        </motion.div>
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/#archive"
          className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-2 py-1"
        >
          <span>Scroll to Look What I&apos;ve Done</span>
          <ArrowDown className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
