"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { experienceEntries } from "@/constants";

export default function EditorialExperience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="experience"
      aria-labelledby="experience-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="space-y-1.5 pb-6">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
          Experience
        </p>
        <h2
          id="experience-heading"
          className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
        >
          Internship &amp; Practical Engineering
        </h2>
      </div>

      <div className="space-y-6">
        {experienceEntries.map((entry) => (
          <article
            key={entry.organization}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 overflow-hidden shadow-sm"
          >
            {/* Editorial Top Banner */}
            <div className="bg-gradient-to-r from-blue-500/10 via-slate-50 to-cyan-500/10 dark:from-blue-600/20 dark:via-[#0B1120] dark:to-cyan-500/10 p-6 sm:p-7 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-blue-600 dark:text-cyan-400">
                  <span>
                    {entry.indexLabel} / {entry.organization}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span>{entry.typeLabel}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white flex items-center gap-2.5">
                  <Briefcase className="size-5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span>{entry.role}</span>
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono bg-white dark:bg-[#070B14] border border-slate-200 dark:border-blue-500/30 text-slate-700 dark:text-slate-200 w-max shrink-0">
                <Calendar className="size-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{entry.period}</span>
              </div>
            </div>

            {/* Structured Breakdown Columns */}
            <div className="p-6 sm:p-7 space-y-6">
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                {entry.summary}
              </p>

              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Engineering Breakdown
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {entry.breakdown.map((col) => (
                    <div
                      key={col.title}
                      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-[#070B14]/80 p-4 space-y-2.5"
                    >
                      <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-blue-700 dark:text-cyan-400">
                        {col.title}
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {col.items.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span
                              className="size-1.5 rounded-xs bg-blue-500 mt-1.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
