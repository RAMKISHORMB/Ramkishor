"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { education, profile } from "@/constants";
import MorphingText from "../Profile/morphing-text";

export default function About() {
  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="lg:col-span-5 rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 flex flex-col justify-between gap-5 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400">
            <Compass className="size-4" />
            <span className="text-xs font-mono uppercase tracking-widest font-semibold">
              About / Profile
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {education.period}
          </span>
        </div>

        <h2
          id="about-heading"
          className="text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white"
        >
          Engineering Focus
        </h2>

        <div className="font-bold w-full flex items-center justify-start gap-1.5 text-slate-900 dark:text-white">
          <p className="inline text-base">Building across</p>
          <div className="min-w-[7rem]">
            <MorphingText
              texts={profile.morphingRoles}
              className="text-base text-left text-blue-700 dark:text-cyan-300"
            />
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {profile.aboutIntro}
        </p>
      </div>

      <div className="space-y-2.5 pt-4 border-t border-slate-200/80 dark:border-blue-500/20">
        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Primary Research & Engineering Domains
        </p>
        <div className="flex flex-wrap gap-2">
          {profile.focusAreas.map((area) => (
            <span
              key={area}
              className="text-xs font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-700 dark:bg-navy-850 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
