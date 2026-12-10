"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { education, profile } from "@/constants";

function HumanoidCompanion({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, x: -12 }}
      animate={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, x: 0, y: [0, -5, 0] }
      }
      transition={{
        opacity: { duration: 0.45 },
        x: { duration: 0.45 },
        y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
      }}
      className="flex flex-col items-center shrink-0 select-none"
    >
      <svg
        width="98"
        height="182"
        viewBox="0 0 98 182"
        className="drop-shadow-[0_14px_24px_rgba(6,182,212,0.22)] overflow-visible"
      >
        <defs>
          <linearGradient id="bot-shell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="bot-visor" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* Antenna */}
        <line
          x1="44"
          y1="8"
          x2="44"
          y2="19"
          stroke="#64748B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="44" cy="7" r="3.5" fill="#06B6D4" />

        {/* Robotic Head */}
        <rect
          x="22"
          y="18"
          width="44"
          height="32"
          rx="11"
          fill="url(#bot-shell)"
          stroke="#3B82F6"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Visor */}
        <rect
          x="27"
          y="25"
          width="34"
          height="16"
          rx="6"
          fill="url(#bot-visor)"
        />
        {/* Glowing cyan eyes looking toward the ID card */}
        <motion.ellipse
          cx="39"
          cy="33"
          rx="3"
          ry="3.4"
          fill="#22D3EE"
          animate={
            reducedMotion ? undefined : { scaleY: [1, 1, 0.15, 1] }
          }
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.93, 1] }}
        />
        <motion.ellipse
          cx="52"
          cy="33"
          rx="3"
          ry="3.4"
          fill="#22D3EE"
          animate={
            reducedMotion ? undefined : { scaleY: [1, 1, 0.15, 1] }
          }
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.93, 1] }}
        />

        {/* Subtle ID optical check beam directed rightward toward the ID card */}
        <motion.polygon
          points="56,33 96,16 96,52"
          fill="#06B6D4"
          animate={reducedMotion ? { opacity: 0.1 } : { opacity: [0.05, 0.18, 0.05] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Neck joint */}
        <rect x="38" y="50" width="12" height="7" rx="2" fill="#334155" />

        {/* Humanoid Torso */}
        <path
          d="M20 59 C20 55 24 55 28 55 L60 55 C64 55 68 55 68 59 L64 106 C64 111 60 114 55 114 L33 114 C28 114 24 111 24 106 Z"
          fill="url(#bot-shell)"
          stroke="#3B82F6"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {/* Chest arc / core */}
        <rect
          x="33"
          y="67"
          width="22"
          height="16"
          rx="4"
          fill="#0F172A"
          stroke="#3B82F6"
          strokeWidth="1"
        />
        <motion.circle
          cx="44"
          cy="75"
          r="4"
          fill="#06B6D4"
          animate={reducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Left Arm */}
        <path
          d="M20 62 C11 66 10 86 15 101"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="15" cy="103" r="4" fill="#3B82F6" />

        {/* Right Arm extending toward / holding near the hanging ID card */}
        <motion.g
          style={{ transformOrigin: "68px 63px" }}
          animate={
            reducedMotion ? undefined : { rotate: [-4, 5, -4] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M68 62 L88 55 L95 45"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="95" cy="44" r="4.5" fill="#06B6D4" />
        </motion.g>

        {/* Robotic Legs */}
        <rect x="29" y="114" width="11" height="44" rx="5" fill="#475569" />
        <rect x="48" y="114" width="11" height="44" rx="5" fill="#475569" />
        <rect x="26" y="155" width="17" height="9" rx="4" fill="#1E293B" />
        <rect x="45" y="155" width="17" height="9" rx="4" fill="#1E293B" />
      </svg>

      <span className="mt-0.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
        ID Inspect Unit
      </span>
    </motion.div>
  );
}

export default function HolographicIdCard() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * 10).toFixed(2)),
      ry: Number(((px - 0.5) * 12).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div className="w-full max-w-[490px] mx-auto lg:ml-auto flex flex-col sm:flex-row items-center sm:items-end justify-center gap-3 sm:gap-4">
      {/* Humanoid robot companion inspecting/presenting the hanging ID card */}
      <div className="hidden sm:flex pb-4">
        <HumanoidCompanion reducedMotion={Boolean(prefersReducedMotion)} />
      </div>

      {/* Hanging Lanyard & 3D Tilting Digital Engineering ID Card */}
      <div className="w-full max-w-[375px] flex flex-col items-center">
        {/* Wall anchor & animated lanyard ribbon */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
          className="relative z-20 flex flex-col items-center"
        >
          <div className="size-3.5 rounded-full bg-gradient-to-br from-slate-300 to-slate-600 border border-slate-500 shadow-[0_2px_8px_rgba(15,23,42,0.45)] flex items-center justify-center">
            <div className="size-1.5 rounded-full bg-cyan-400" />
          </div>

          <svg
            width="112"
            height="46"
            viewBox="0 0 112 46"
            className="-mt-1 overflow-visible"
          >
            <path
              d="M56 3 L24 38 L42 40 L56 10"
              fill="#0F172A"
              stroke="#3B82F6"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <path
              d="M56 3 L88 38 L70 40 L56 10"
              fill="#1E293B"
              stroke="#06B6D4"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <rect
              x="45"
              y="34"
              width="22"
              height="9"
              rx="3"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="1.1"
            />
            <rect x="52" y="40" width="8" height="6" rx="2" fill="#94A3B8" />
          </svg>
        </motion.div>

        {/* Glassmorphism 3D Tilting ID Card */}
        <div
          className="w-full -mt-1 [perspective:1100px]"
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
        >
          <motion.div
            initial={false}
            animate={
              prefersReducedMotion
                ? undefined
                : hovered
                  ? { rotateZ: 0 }
                  : { rotateZ: [-0.55, 0.55, -0.55] }
            }
            transition={{
              duration: hovered ? 0.2 : 5.5,
              repeat: hovered ? 0 : Infinity,
              ease: "easeInOut",
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="relative rounded-3xl border border-blue-500/35 bg-gradient-to-br from-white/95 via-slate-50/95 to-blue-50/90 dark:from-[#0B1120]/95 dark:via-[#0F172A]/95 dark:to-[#13203A]/95 p-5 sm:p-6 text-slate-900 dark:text-slate-100 backdrop-blur-xl shadow-[0_24px_55px_-22px_rgba(37,99,235,0.45)] overflow-hidden"
          >
            {/* Lanyard slot recess */}
            <div
              aria-hidden="true"
              className="mx-auto mb-3 w-12 h-2 rounded-full bg-slate-200 dark:bg-navy-950 border border-blue-500/35"
            />

            {/* Subtle interactive cursor holographic reflection */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(260px circle at ${tilt.gx}% ${tilt.gy}%, rgba(59, 130, 246, 0.22), rgba(6, 182, 212, 0.08) 45%, transparent 72%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[1px] rounded-[23px] border border-white/25 dark:border-white/10"
            />

            {/* Strictly permitted ID content only: no Department Topper, no ID numbers, no barcode */}
            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-blue-500/20 text-[10px] font-mono uppercase tracking-[0.18em] text-blue-700 dark:text-cyan-300">
                <span>Digital Engineering ID</span>
                <span className="text-slate-500 dark:text-slate-400">
                  Class of {education.graduationYear}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                <div className="relative w-28 h-36 rounded-2xl overflow-hidden border border-blue-500/40 bg-white shrink-0 shadow-[0_10px_28px_-12px_rgba(37,99,235,0.45)]">
                  <Image
                    src={profile.portraitSrc}
                    alt={profile.portraitAlt}
                    fill
                    priority
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5 min-w-0 pt-0.5">
                  <h2 className="text-lg sm:text-xl font-bold font-glancyr700 tracking-wide text-slate-900 dark:text-white leading-tight">
                    {profile.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400 leading-snug">
                    {education.department}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                    {education.specialization}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {education.institution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-200/80 dark:border-blue-500/20 text-xs font-mono">
                <div className="rounded-xl bg-slate-100/90 dark:bg-navy-950/85 border border-slate-200 dark:border-blue-500/20 px-3 py-2">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Cohort
                  </span>
                  <span className="text-slate-900 dark:text-slate-100 font-semibold">
                    Class of {education.graduationYear}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-100/90 dark:bg-navy-950/85 border border-slate-200 dark:border-blue-500/20 px-3 py-2">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Academic Average
                  </span>
                  <span className="text-blue-700 dark:text-cyan-300 font-semibold">
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
