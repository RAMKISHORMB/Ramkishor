"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ProjectVisualProps {
  slug: string;
  compact?: boolean;
}

export default function ProjectVisual({
  slug,
  compact = false,
}: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const heightClass = compact ? "h-32" : "h-36";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full ${heightClass} rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-100/90 dark:bg-navy-950/95 overflow-hidden select-none`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(2,132,199,0.08),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.14),transparent_65%)]" />
      {renderVisualBySlug(slug, Boolean(prefersReducedMotion))}
    </div>
  );
}

function renderVisualBySlug(slug: string, reducedMotion: boolean) {
  switch (slug) {
    case "forgesight":
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Conveyor belt track */}
          <rect
            x="18"
            y="84"
            width="284"
            height="14"
            rx="7"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          {[34, 78, 122, 166, 210, 254, 286].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy="91"
              r="2.5"
              fill="var(--pv-accent)"
              opacity="0.55"
            />
          ))}

          {/* Conveyor parts + bounding boxes */}
          <rect
            x="48"
            y="64"
            width="30"
            height="18"
            rx="2"
            fill="var(--pv-primary-soft)"
            stroke="var(--pv-primary)"
            strokeWidth="1"
          />
          <rect
            x="43"
            y="58"
            width="40"
            height="26"
            rx="2"
            fill="none"
            stroke="var(--pv-primary)"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text
            x="45"
            y="53"
            fill="var(--pv-text-primary)"
            fontSize="7"
            fontFamily="monospace"
          >
            PASS
          </text>

          <rect
            x="130"
            y="64"
            width="32"
            height="18"
            rx="2"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />
          <rect
            x="124"
            y="56"
            width="44"
            height="28"
            rx="2"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />
          <text
            x="126"
            y="51"
            fill="var(--pv-text-accent)"
            fontSize="7"
            fontFamily="monospace"
          >
            DEFECT
          </text>

          {/* Overhead vision sensor + inference link */}
          <rect
            x="132"
            y="14"
            width="28"
            height="12"
            rx="3"
            fill="var(--pv-node)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />
          <path
            d="M 146 26 L 124 56 M 146 26 L 168 56"
            stroke="var(--pv-accent)"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="2 2"
          />

          {/* Inference-flow pulse to sorting actuator */}
          <path
            d="M 160 20 L 236 20 L 236 34"
            fill="none"
            stroke="var(--pv-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {!reducedMotion && (
            <motion.circle
              cx={160}
              cy={20}
              r="2.6"
              fill="var(--pv-accent)"
              className="hidden md:block"
              initial={{ cx: 160, cy: 20 }}
              animate={{ cx: [160, 236, 236], cy: [20, 20, 34] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          )}

          {/* Sorting actuator arm */}
          <rect
            x="224"
            y="34"
            width="24"
            height="10"
            rx="2"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeWidth="1"
          />
          <motion.g
            animate={reducedMotion ? undefined : { rotate: [-6, 8, -6] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "236px", originY: "44px" }}
          >
            <path
              d="M 236 44 L 252 60 L 244 76"
              fill="none"
              stroke="var(--pv-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="252" cy="60" r="2.5" fill="var(--pv-accent)" />
            <path
              d="M 238 76 L 250 76"
              stroke="var(--pv-accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            VISION INFERENCE · QC POLICY · ROBOTIC SORTING
          </text>
        </svg>
      );

    case "clave":
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line
              key={`vx-${x}`}
              x1={x}
              y1="14"
              x2={x}
              y2="98"
              stroke="var(--pv-grid)"
              strokeWidth="0.75"
            />
          ))}
          {[32, 54, 76].map((y) => (
            <line
              key={`hy-${y}`}
              x1="20"
              y1={y}
              x2="300"
              y2={y}
              stroke="var(--pv-grid)"
              strokeWidth="0.75"
            />
          ))}

          <rect
            x="126"
            y="42"
            width="32"
            height="24"
            rx="3"
            fill="var(--pv-node-muted)"
            stroke="var(--pv-muted)"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <text
            x="130"
            y="57"
            fill="var(--pv-text)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            OBST
          </text>

          <path
            d="M 52 74 L 96 74 L 96 28 L 196 28 L 196 58 L 246 58"
            fill="none"
            stroke="var(--pv-accent)"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <motion.g
            animate={
              reducedMotion
                ? undefined
                : { x: [0, 44, 44, 148, 148, 186], y: [0, 0, -46, -46, -16, -16] }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <rect
              x="34"
              y="62"
              width="28"
              height="20"
              rx="4"
              fill="var(--pv-node)"
              stroke="var(--pv-primary)"
              strokeWidth="1.5"
            />
            <circle cx="48" cy="70" r="3.5" fill="var(--pv-accent)" />
            <circle cx="40" cy="83" r="3" fill="var(--pv-primary)" />
            <circle cx="56" cy="83" r="3" fill="var(--pv-primary)" />
          </motion.g>
          <text
            x="28"
            y="95"
            fill="var(--pv-text-primary)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            LIVE AMR SIM
          </text>

          <rect
            x="246"
            y="40"
            width="48"
            height="36"
            rx="4"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />
          <text
            x="253"
            y="54"
            fill="var(--pv-text-accent)"
            fontSize="7"
            fontFamily="monospace"
          >
            YOLO
          </text>
          <text
            x="253"
            y="66"
            fill="var(--pv-text)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            SEGREGATE
          </text>

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            CONCEPTUAL AMR · A* PATH · WASTE CLASSIFICATION
          </text>
        </svg>
      );

    case "rhythm-trace":
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <rect
            x="16"
            y="16"
            width="126"
            height="68"
            rx="4"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="22"
            y="28"
            fill="var(--pv-text-accent)"
            fontSize="7"
            fontFamily="monospace"
          >
            TRUST: HIGH
          </text>

          <rect
            x="150"
            y="16"
            width="92"
            height="68"
            rx="4"
            fill="var(--pv-primary-soft)"
            stroke="var(--pv-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text
            x="156"
            y="28"
            fill="var(--pv-text-primary)"
            fontSize="7"
            fontFamily="monospace"
          >
            REVIEW / ARTEFACT
          </text>

          <path
            d="M 22 58 L 38 58 L 43 52 L 47 58 L 52 62 L 57 34 L 62 68 L 66 58 L 76 54 L 83 58 L 100 58 L 105 52 L 109 58 L 114 62 L 119 34 L 124 68 L 128 58 L 140 58"
            fill="none"
            stroke="var(--pv-accent)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 154 62 Q 165 44, 174 64 T 192 50 L 204 58 L 236 58"
            fill="none"
            stroke="var(--pv-primary)"
            strokeWidth="1.4"
            strokeDasharray="2 1"
          />
          <text
            x="205"
            y="74"
            fill="var(--pv-muted)"
            fontSize="6"
            fontFamily="monospace"
          >
            DROPOUT
          </text>

          <rect
            x="250"
            y="16"
            width="54"
            height="68"
            rx="4"
            fill="var(--pv-node)"
            stroke="var(--pv-accent)"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <text
            x="257"
            y="30"
            fill="var(--pv-text)"
            fontSize="7"
            fontFamily="monospace"
          >
            AUDIT
          </text>
          {[42, 54, 66].map((ly) => (
            <line
              key={ly}
              x1="257"
              y1={ly}
              x2="296"
              y2={ly}
              stroke="var(--pv-accent)"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            ECG REPLAY · ARTEFACT ROUTING · EVIDENCE AUDIT
          </text>
        </svg>
      );

    case "fraudguard":
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <line
            x1="44"
            y1="34"
            x2="96"
            y2="54"
            stroke="var(--pv-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <line
            x1="44"
            y1="74"
            x2="96"
            y2="54"
            stroke="var(--pv-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <line
            x1="96"
            y1="54"
            x2="132"
            y2="34"
            stroke="var(--pv-accent)"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
          <line
            x1="96"
            y1="54"
            x2="132"
            y2="76"
            stroke="var(--pv-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {[
            { cx: 44, cy: 34, tone: "primary" },
            { cx: 44, cy: 74, tone: "primary" },
            { cx: 96, cy: 54, tone: "accent" },
            { cx: 132, cy: 34, tone: "accent" },
            { cx: 132, cy: 76, tone: "primary" },
          ].map((node, i) => (
            <circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="6"
              fill="var(--pv-node)"
              stroke={
                node.tone === "accent" ? "var(--pv-accent)" : "var(--pv-primary)"
              }
              strokeWidth="1.4"
            />
          ))}

          <path
            d="M 142 54 L 158 54"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />
          <rect
            x="158"
            y="24"
            width="78"
            height="24"
            rx="4"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeWidth="1"
          />
          <text
            x="166"
            y="39"
            fill="var(--pv-text-primary)"
            fontSize="6.8"
            fontFamily="monospace"
          >
            TF-IDF + NB
          </text>

          <rect
            x="158"
            y="60"
            width="78"
            height="24"
            rx="4"
            fill="var(--pv-node)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />
          <text
            x="167"
            y="75"
            fill="var(--pv-text-accent)"
            fontSize="6.8"
            fontFamily="monospace"
          >
            RULE ENGINE
          </text>

          <path
            d="M 236 36 L 252 36 M 236 72 L 252 72"
            stroke="var(--pv-accent)"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <rect
            x="252"
            y="24"
            width="52"
            height="24"
            rx="4"
            fill="var(--pv-primary-soft)"
            stroke="var(--pv-primary)"
            strokeWidth="1"
          />
          <text
            x="261"
            y="39"
            fill="var(--pv-text-primary)"
            fontSize="6.8"
            fontFamily="monospace"
          >
            NORMAL
          </text>

          <rect
            x="252"
            y="60"
            width="52"
            height="24"
            rx="4"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />
          <text
            x="259"
            y="75"
            fill="var(--pv-text-accent)"
            fontSize="6.8"
            fontFamily="monospace"
          >
            FLAGGED
          </text>

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            TRANSACTION GRAPH · NAIVE BAYES · RISK RULES
          </text>
        </svg>
      );

    case "biochemx":
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <rect
            x="18"
            y="16"
            width="174"
            height="74"
            rx="5"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="28"
            y="30"
            fill="var(--pv-text-accent)"
            fontSize="7"
            fontFamily="monospace"
          >
            ANALYTE REFERENCE BANDS
          </text>

          {[
            { y: 44, bandX: 70, bandW: 64, dotX: 102, label: "GLU" },
            { y: 60, bandX: 60, bandW: 72, dotX: 118, label: "ALT" },
            { y: 76, bandX: 76, bandW: 54, dotX: 90, label: "CRE" },
          ].map((row) => (
            <g key={row.label}>
              <text
                x="28"
                y={row.y + 3}
                fill="var(--pv-muted)"
                fontSize="6.8"
                fontFamily="monospace"
              >
                {row.label}
              </text>
              <line
                x1="56"
                y1={row.y}
                x2="178"
                y2={row.y}
                stroke="var(--pv-grid)"
                strokeWidth="2"
              />
              <rect
                x={row.bandX}
                y={row.y - 4}
                width={row.bandW}
                height="8"
                rx="2"
                fill="var(--pv-accent-soft)"
                stroke="var(--pv-accent)"
                strokeOpacity="0.6"
                strokeWidth="0.75"
              />
              <circle cx={row.dotX} cy={row.y} r="3" fill="var(--pv-accent)" />
            </g>
          ))}

          <rect
            x="202"
            y="16"
            width="100"
            height="74"
            rx="5"
            fill="var(--pv-node)"
            stroke="var(--pv-accent)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="210"
            y="30"
            fill="var(--pv-text-primary)"
            fontSize="7"
            fontFamily="monospace"
          >
            PATHWAY MAP
          </text>
          <path
            d="M 222 52 L 252 40 L 282 54 L 252 72 Z"
            fill="none"
            stroke="var(--pv-primary)"
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />
          {[
            { cx: 222, cy: 52 },
            { cx: 252, cy: 40 },
            { cx: 282, cy: 54 },
            { cx: 252, cy: 72 },
          ].map((n, i) => (
            <circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r="4"
              fill="var(--pv-surface)"
              stroke="var(--pv-accent)"
              strokeWidth="1.2"
            />
          ))}

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            CLINICAL BIOCHEMISTRY · REFERENCE INTERVALS · ML
          </text>
        </svg>
      );

    case "robotraverse":
    default:
      return (
        <svg
          viewBox="0 0 320 130"
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <rect
            x="26"
            y="42"
            width="36"
            height="28"
            rx="5"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeWidth="1.4"
          />
          <rect x="30" y="37" width="12" height="4" rx="1" fill="var(--pv-accent)" />
          <rect x="30" y="71" width="12" height="4" rx="1" fill="var(--pv-accent)" />

          <path
            d="M 62 56 L 116 34 M 62 56 L 122 56 M 62 56 L 116 78"
            stroke="var(--pv-accent)"
            strokeOpacity="0.65"
            strokeWidth="1.1"
            strokeDasharray="3 2"
          />
          <path
            d="M 96 40 A 26 26 0 0 1 96 72"
            fill="none"
            stroke="var(--pv-accent)"
            strokeOpacity="0.5"
            strokeWidth="1"
          />

          <rect
            x="122"
            y="38"
            width="16"
            height="36"
            rx="3"
            fill="var(--pv-primary-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />

          <rect
            x="156"
            y="22"
            width="146"
            height="68"
            rx="5"
            fill="var(--pv-node)"
            stroke="var(--pv-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <rect
            x="166"
            y="34"
            width="38"
            height="42"
            rx="3"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />
          <text
            x="171"
            y="53"
            fill="var(--pv-text-accent)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            SONAR
          </text>
          <text
            x="171"
            y="63"
            fill="var(--pv-muted)"
            fontSize="6"
            fontFamily="monospace"
          >
            SENSE
          </text>

          <line
            x1="204"
            y1="55"
            x2="214"
            y2="55"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />

          <rect
            x="214"
            y="34"
            width="38"
            height="42"
            rx="3"
            fill="var(--pv-primary-soft)"
            stroke="var(--pv-primary)"
            strokeWidth="1"
          />
          <text
            x="219"
            y="53"
            fill="var(--pv-text-primary)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            ESP32
          </text>
          <text
            x="222"
            y="63"
            fill="var(--pv-muted)"
            fontSize="6"
            fontFamily="monospace"
          >
            FSM
          </text>

          <line
            x1="252"
            y1="55"
            x2="262"
            y2="55"
            stroke="var(--pv-accent)"
            strokeWidth="1.2"
          />

          <rect
            x="262"
            y="34"
            width="32"
            height="42"
            rx="3"
            fill="var(--pv-accent-soft)"
            stroke="var(--pv-accent)"
            strokeWidth="1"
          />
          <text
            x="268"
            y="53"
            fill="var(--pv-text-accent)"
            fontSize="6.5"
            fontFamily="monospace"
          >
            PWM
          </text>
          <text
            x="267"
            y="63"
            fill="var(--pv-muted)"
            fontSize="6"
            fontFamily="monospace"
          >
            DRIVE
          </text>

          <text
            x="18"
            y="116"
            fill="var(--pv-muted)"
            fontSize="7.5"
            fontFamily="monospace"
          >
            SENSOR → ESP32 FSM → PWM MOTOR CONTROL
          </text>
        </svg>
      );
  }
}
