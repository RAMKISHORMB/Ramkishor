"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, GraduationCap } from "lucide-react";
import { achievements, certifications, education } from "@/constants";

export default function AchievementsEducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full space-y-12 py-8 sm:py-12 border-b border-slate-200 dark:border-slate-800/80"
    >
      {/* Achievements & Certifications Section */}
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="scroll-mt-24 space-y-8"
      >
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
            Achievements &amp; Certifications
          </p>
          <h2
            id="achievements-heading"
            className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
          >
            Academic Recognition &amp; Credentials
          </h2>
        </div>

        {/* Academic & Hackathon Honors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-blue-500/70 dark:hover:border-cyan-400/60 transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/25">
                    {item.category}
                  </span>
                  <Award className="size-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-blue-600 dark:text-cyan-400">
                    {item.issuer} · {item.period}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.proofUrl && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <Link
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-700 dark:text-cyan-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  >
                    <span>{item.proofLabel ?? "View Reference"}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Dedicated Certifications Zone */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400 font-semibold">
            <BadgeCheck className="size-4" />
            <span>Verified Certifications Zone</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl border border-cyan-500/30 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-gradient-to-br dark:from-[#0B1120] dark:to-[#070B14] p-5 sm:p-6 flex flex-col justify-between gap-3 hover:border-cyan-400 transition-colors shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 mb-2">
                      {cert.category} · {cert.period}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-blue-600 dark:text-cyan-400 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <BadgeCheck className="size-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-24 space-y-6 pt-2"
      >
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
            Education
          </p>
          <h2
            id="education-heading"
            className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
          >
            Academic Foundation
          </h2>
        </div>

        <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono text-blue-600 dark:text-cyan-400">
              <GraduationCap className="size-4 shrink-0" />
              <span>
                {education.institution} · {education.location} ·{" "}
                {education.period}
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white">
              {education.degree}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {education.achievement} · Cumulative GPA: {education.cgpa}
            </p>
            <div className="space-y-1.5 pt-1">
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Coursework &amp; Academic Focus
              </p>
              <div className="flex flex-wrap gap-1.5">
                {education.academicInterests.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0 font-mono">
            <div className="rounded-2xl border border-slate-200 dark:border-blue-500/30 bg-slate-50 dark:bg-[#070B14] px-4 py-3.5">
              <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">
                CGPA
              </span>
              <span className="text-lg font-bold text-blue-600 dark:text-cyan-400">
                {education.cgpa}
              </span>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-blue-500/30 bg-slate-50 dark:bg-[#070B14] px-4 py-3.5">
              <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">
                Class Of
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {education.graduationYear}
              </span>
            </div>
          </div>
        </article>
      </section>
    </motion.div>
  );
}
