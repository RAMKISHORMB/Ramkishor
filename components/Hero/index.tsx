"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Mail,
} from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { education, profile } from "@/constants";
import LidarViewport from "./LidarViewport";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-blue-500/25 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm dark:shadow-[0_0_50px_-22px_rgba(59,130,246,0.35)]"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/25 dark:border-cyan-400/30">
                <span
                  className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                  aria-hidden="true"
                />
                {profile.availabilityLabel}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-navy-850 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-blue-500/20">
                Class of {education.graduationYear} · CGPA {education.cgpa}
              </span>
            </div>

            <div className="space-y-2">
              <h1
                id="hero-heading"
                className="text-3xl sm:text-5xl font-bold font-glancyr700 tracking-tight text-slate-900 dark:text-white leading-[1.08]"
              >
                {profile.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-blue-700 dark:text-cyan-400">
                {profile.headline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {education.degree}, {education.institution}.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-850 border border-slate-200 dark:border-blue-500/20">
                {education.achievement}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-850 border border-slate-200 dark:border-blue-500/20">
                AWS Generative AI 2026
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/80 dark:border-blue-500/20">
            <Link
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 text-white dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
            >
              <GitHubLogoIcon className="size-4" />
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" />
            </Link>

            <Link
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-navy-850 text-slate-800 dark:text-cyan-200 border border-slate-200 dark:border-cyan-400/30 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
            >
              <LinkedInLogoIcon className="size-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3.5" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-100 dark:bg-navy-850 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-blue-500/25 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
            >
              <Mail className="size-4 text-blue-600 dark:text-cyan-400" />
              <span>Contact</span>
            </Link>

            <Link
              href="/#resumes"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono text-blue-700 dark:text-cyan-300 hover:bg-blue-500/10 dark:hover:bg-cyan-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
            >
              <FileText className="size-4" />
              <span>Resumes</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5 rounded-2xl border border-slate-200/90 dark:border-cyan-400/25 bg-white/95 dark:bg-navy-900/95 text-slate-900 dark:text-slate-100 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden shadow-sm dark:shadow-[0_0_50px_-22px_rgba(6,182,212,0.3)]"
        >
          <LidarViewport />
        </motion.div>
      </div>
    </section>
  );
}
