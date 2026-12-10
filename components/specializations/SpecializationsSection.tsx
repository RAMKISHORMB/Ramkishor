"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Cpu, Eye, Navigation, Server } from "lucide-react";
import { specializations } from "@/constants";
import type { SpecializationArea } from "@/types/portfolio";

function SpecializationGraphic({
  id,
  reducedMotion,
}: {
  id: SpecializationArea["id"];
  reducedMotion: boolean;
}) {
  if (id === "ai-cv") {
    return (
      <svg
        viewBox="0 0 280 96"
        className="w-full h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid-cv"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="280" height="96" fill="url(#grid-cv)" />
        <rect
          x="22"
          y="18"
          width="68"
          height="54"
          rx="4"
          fill="#3B82F6"
          fillOpacity="0.1"
          stroke="#3B82F6"
          strokeWidth="1.4"
        />
        <text
          x="26"
          y="30"
          fill="#93C5FD"
          fontSize="7"
          fontFamily="monospace"
        >
          WASTE_OBJ
        </text>
        <rect
          x="114"
          y="26"
          width="66"
          height="46"
          rx="4"
          fill="#06B6D4"
          fillOpacity="0.1"
          stroke="#06B6D4"
          strokeWidth="1.4"
        />
        <text
          x="118"
          y="38"
          fill="#67E8F9"
          fontSize="7"
          fontFamily="monospace"
        >
          DEFECT_BOX
        </text>
        <motion.line
          x1="10"
          x2="270"
          stroke="#3B82F6"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          animate={reducedMotion ? { y1: 48, y2: 48 } : { y1: [16, 78, 16], y2: [16, 78, 16] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <text
          x="196"
          y="46"
          fill="#94A3B8"
          fontSize="7.5"
          fontFamily="monospace"
        >
          ONNX / YOLO
        </text>
        <text
          x="196"
          y="60"
          fill="#67E8F9"
          fontSize="7"
          fontFamily="monospace"
        >
          CPU PIPELINE
        </text>
      </svg>
    );
  }

  if (id === "robotics") {
    return (
      <svg
        viewBox="0 0 280 96"
        className="w-full h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="48"
          r="34"
          fill="none"
          stroke="#1E293B"
          strokeDasharray="3 3"
        />
        <circle cx="60" cy="48" r="20" fill="none" stroke="#1E3A8A" />
        <motion.line
          x1="60"
          y1="48"
          x2="60"
          y2="14"
          stroke="#06B6D4"
          strokeWidth="1.5"
          style={{ transformOrigin: "60px 48px" }}
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        <circle cx="60" cy="48" r="4" fill="#3B82F6" />
        {/* Conceptual A* waypoint path */}
        <path
          d="M 118 72 L 154 72 L 154 44 L 210 44 L 210 24 L 252 24"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.8"
          strokeDasharray="4 2"
        />
        <rect
          x="166"
          y="56"
          width="24"
          height="20"
          rx="3"
          fill="#F59E0B"
          fillOpacity="0.2"
          stroke="#F59E0B"
          strokeWidth="1"
        />
        <circle cx="252" cy="24" r="4.5" fill="#06B6D4" />
        <text
          x="118"
          y="24"
          fill="#94A3B8"
          fontSize="7"
          fontFamily="monospace"
        >
          A* GRID SIM + ROS 2 DDS
        </text>
      </svg>
    );
  }

  if (id === "fullstack") {
    return (
      <svg
        viewBox="0 0 280 96"
        className="w-full h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950"
        aria-hidden="true"
      >
        {[
          { x: 18, label: "NEXT / REACT" },
          { x: 104, label: "FASTAPI / WS" },
          { x: 192, label: "POSTGRES / SQL" },
        ].map((box, idx) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y="26"
              width="70"
              height="42"
              rx="6"
              fill="#0F172A"
              stroke={idx === 1 ? "#06B6D4" : "#3B82F6"}
              strokeOpacity="0.7"
            />
            <text
              x={box.x + 35}
              y="50"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="7"
              fontFamily="monospace"
            >
              {box.label}
            </text>
          </g>
        ))}
        <line
          x1="88"
          y1="47"
          x2="104"
          y2="47"
          stroke="#06B6D4"
          strokeWidth="1.4"
        />
        <line
          x1="174"
          y1="47"
          x2="192"
          y2="47"
          stroke="#3B82F6"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 96"
      className="w-full h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950"
      aria-hidden="true"
    >
      <rect
        x="24"
        y="22"
        width="56"
        height="52"
        rx="6"
        fill="#0F172A"
        stroke="#3B82F6"
      />
      <text
        x="52"
        y="51"
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="8"
        fontFamily="monospace"
      >
        MCU / ESP32
      </text>
      <polyline
        points="98,58 118,58 118,34 146,34 146,58 176,58 176,34 206,34 206,58 254,58"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="1.8"
      />
      <text
        x="100"
        y="76"
        fill="#94A3B8"
        fontSize="7"
        fontFamily="monospace"
      >
        GPIO · EMBEDDED C · SERIAL / HTTP
      </text>
    </svg>
  );
}

const DOMAIN_ICONS: Record<SpecializationArea["id"], React.ReactNode> = {
  "ai-cv": <Eye className="size-4 text-blue-600 dark:text-cyan-400" />,
  robotics: <Navigation className="size-4 text-blue-600 dark:text-cyan-400" />,
  fullstack: <Server className="size-4 text-blue-600 dark:text-cyan-400" />,
  embedded: <Cpu className="size-4 text-blue-600 dark:text-cyan-400" />,
};

export default function SpecializationsSection() {
  const prefersReducedMotion = useReducedMotion();

  const handleJump = (href: string) => {
    const hash = href.replace(/^\/#/, "");
    const el = document.getElementById(hash);
    if (el) {
      if (hash.startsWith("project-")) {
        window.dispatchEvent(
          new CustomEvent("portfolio:jump-project", {
            detail: { slug: hash.replace("project-", "") },
          })
        );
      }
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <motion.section
      id="specializations"
      aria-labelledby="specializations-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6">
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
            Engineering Domains
          </p>
          <h2
            id="specializations-heading"
            className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
          >
            Core Engineering Specializations
          </h2>
        </div>
        <p className="text-xs font-mono text-slate-600 dark:text-slate-400 max-w-md sm:text-right">
          Four connected engineering domains tying software architecture to
          intelligent perception, simulation, and hardware interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {specializations.map((spec) => (
          <article
            key={spec.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1120]/90 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-blue-500/70 dark:hover:border-cyan-400/60 transition-colors shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400 font-semibold">
                  {spec.code}
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                  {DOMAIN_ICONS[spec.id]}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold font-glancyr700 text-slate-900 dark:text-white">
                  {spec.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {spec.description}
                </p>
              </div>

              <SpecializationGraphic
                id={spec.id}
                reducedMotion={Boolean(prefersReducedMotion)}
              />

              <div className="flex flex-wrap gap-1.5">
                {spec.technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-mono ${
                      tech.learning
                        ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-medium"
                        : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>

              {spec.scopeNote && (
                <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300/90 border-l-2 border-amber-500/60 pl-2.5 leading-relaxed">
                  {spec.scopeNote}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Linked Evidence:
              </span>
              {spec.relatedItems.map((rel) => (
                <button
                  key={rel.label}
                  type="button"
                  onClick={() => handleJump(rel.href)}
                  className="inline-flex items-center gap-1 rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[11px] font-mono text-blue-700 dark:text-cyan-300 hover:bg-blue-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span>{rel.label}</span>
                  <ArrowDownRight className="size-3" />
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
