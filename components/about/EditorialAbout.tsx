"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Layers, Sparkles } from "lucide-react";
import { profile } from "@/constants";

const DOMAIN_PILLARS = [
  { label: "Artificial Intelligence", tone: "blue" },
  { label: "Robotics & Autonomy", tone: "cyan" },
  { label: "Computer Vision", tone: "blue" },
  { label: "Full-Stack Architecture", tone: "cyan" },
  { label: "ROS 2 DDS & Nav2", tone: "blue" },
  { label: "Embedded Integration", tone: "cyan" },
] as const;

const SYSTEM_DISCIPLINES = [
  {
    code: "01",
    name: "Perception & Inference",
    focus: "YOLOv8 object detection, quantized ONNX CPU pipelines & LightGBM routing",
  },
  {
    code: "02",
    name: "Autonomy & Simulation",
    focus: "A* grid navigation, obstacle avoidance & ROS 2 distributed graphs",
  },
  {
    code: "03",
    name: "Full-Stack Control Planes",
    focus: "FastAPI WebSockets, RBAC security, SQLAlchemy & React consoles",
  },
] as const;

export default function EditorialAbout() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="space-y-2 pb-6">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
          {profile.aboutTitle}
        </p>
        <h2
          id="about-heading"
          className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white max-w-3xl"
        >
          {profile.aboutHeadline}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Concise engineering narrative */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            {DOMAIN_PILLARS.map((item) => (
              <span
                key={item.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono ${
                  item.tone === "cyan"
                    ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                    : "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                }`}
              >
                <Sparkles className="size-3" />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Systems integration schematic without repeating project names */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0B1120]/90 p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              <span className="inline-flex items-center gap-2">
                <Cpu className="size-4" />
                <span>End-to-End Architecture</span>
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                SRM · 2028
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] p-3">
              <svg
                viewBox="0 0 360 112"
                className="w-full h-auto"
                role="img"
                aria-label="Engineering pipeline diagram connecting perception models, APIs, UIs, and simulation or embedded hardware"
              >
                <line
                  x1="60"
                  y1="42"
                  x2="300"
                  y2="42"
                  stroke="#3B82F6"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                <motion.circle
                  r="3.5"
                  cy="42"
                  fill="#06B6D4"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { cx: [58, 140, 220, 302] }
                  }
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                {[
                  { x: 18, title: "MODELS", sub: "CV / ML" },
                  { x: 100, title: "APIS", sub: "FastAPI / WS" },
                  { x: 182, title: "UI / OPS", sub: "React / Next" },
                  { x: 264, title: "SIM / EDGE", sub: "ROS 2 / MCU" },
                ].map((node, i) => (
                  <g key={node.title}>
                    <rect
                      x={node.x}
                      y="22"
                      width="76"
                      height="40"
                      rx="8"
                      fill={i % 2 === 0 ? "#0F172A" : "#111C33"}
                      stroke={i % 2 === 0 ? "#3B82F6" : "#06B6D4"}
                      strokeOpacity="0.55"
                    />
                    <text
                      x={node.x + 38}
                      y="39"
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {node.title}
                    </text>
                    <text
                      x={node.x + 38}
                      y="52"
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="7.5"
                      fontFamily="monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
                <text
                  x="180"
                  y="90"
                  textAnchor="middle"
                  fill="#06B6D4"
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  PERCEPTION → FASTAPI → TELEMETRY → AUTONOMY LOOP
                </text>
              </svg>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Layers className="size-3.5" />
                <span>Core System Capabilities</span>
              </div>
              <ul className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {SYSTEM_DISCIPLINES.map((item) => (
                  <li key={item.code} className="py-2 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[10px] font-mono text-blue-600 dark:text-cyan-400">
                        {item.code}
                      </span>
                      <span className="text-xs font-mono font-semibold text-slate-900 dark:text-white">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {item.focus}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
