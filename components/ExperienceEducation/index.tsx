"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Briefcase, Calendar, GraduationCap } from "lucide-react";
import { certifications, education, experience } from "@/constants";

export default function ExperienceEducation() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="experience"
      aria-labelledby="experience-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 sm:p-8 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Background &amp; Credentials
            </p>
            <h2
              id="experience-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
            >
              Experience &amp; Education
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Internship, undergraduate academics, and cloud certification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          {/* Experience */}
          <div className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-slate-50/80 dark:bg-navy-850/90 p-5 flex flex-col justify-between gap-4 hover:border-blue-500/50 dark:hover:border-cyan-400/50 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="size-9 rounded-xl bg-blue-50 dark:bg-navy-950 border border-blue-200 dark:border-blue-500/25 flex items-center justify-center">
                  <Briefcase className="size-4 text-blue-700 dark:text-cyan-400" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                  Experience
                </span>
              </div>

              {experience.map((item) => (
                <div key={item.organization} className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-blue-700 dark:text-cyan-300">
                    {item.organization}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Calendar className="size-3" />
                    <span>{item.duration}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-slate-50/80 dark:bg-navy-850/90 p-5 flex flex-col justify-between gap-4 hover:border-blue-500/50 dark:hover:border-cyan-400/50 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="size-9 rounded-xl bg-blue-50 dark:bg-navy-950 border border-blue-200 dark:border-blue-500/25 flex items-center justify-center">
                  <GraduationCap className="size-4 text-blue-700 dark:text-blue-400" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                  {education.period}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {education.degree}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {education.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-blue-500/15">
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                CGPA {education.cgpa}
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-blue-500/20">
                {education.achievement}
              </span>
            </div>
          </div>

          {/* Certification */}
          <div className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-slate-50/80 dark:bg-navy-850/90 p-5 flex flex-col justify-between gap-4 hover:border-blue-500/50 dark:hover:border-cyan-400/50 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="size-9 rounded-xl bg-blue-50 dark:bg-navy-950 border border-blue-200 dark:border-blue-500/25 flex items-center justify-center">
                  <Award className="size-4 text-sky-700 dark:text-cyan-300" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                  Certification
                </span>
              </div>

              {certifications.map((cert) => (
                <div key={cert.title} className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {cert.title} — {cert.year}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {cert.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
