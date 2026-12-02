import React from "react";

const corridorPoints: Array<{
  cx: number;
  cy: number;
  r: number;
  tone: "primary" | "accent";
  opacity: number;
}> = (() => {
  const pts: Array<{
    cx: number;
    cy: number;
    r: number;
    tone: "primary" | "accent";
    opacity: number;
  }> = [];
  const rings = [38, 68, 102, 138, 174];
  for (const radius of rings) {
    const count = Math.round(radius * 0.42);
    for (let i = 0; i < count; i++) {
      const angle =
        -Math.PI * 0.92 + (i / Math.max(count - 1, 1)) * (Math.PI * 0.84);
      const cx = 200 + Math.cos(angle) * radius * 1.12;
      const cy = 228 + Math.sin(angle) * radius * 0.62;
      if (cx >= 12 && cx <= 388 && cy >= 18 && cy <= 250) {
        const isSweep = angle > -1.35 && angle < -0.55;
        pts.push({
          cx: Number(cx.toFixed(1)),
          cy: Number(cy.toFixed(1)),
          r: isSweep ? 1.65 : 1.25,
          tone: isSweep ? "accent" : "primary",
          opacity: isSweep ? 0.9 : 0.52,
        });
      }
    }
  }

  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    const y = 236 - t * 146;
    const spread = 132 - t * 92;
    pts.push(
      {
        cx: Number((200 - spread).toFixed(1)),
        cy: Number(y.toFixed(1)),
        r: 1.5,
        tone: "accent",
        opacity: 0.72,
      },
      {
        cx: Number((200 + spread).toFixed(1)),
        cy: Number(y.toFixed(1)),
        r: 1.5,
        tone: "accent",
        opacity: 0.72,
      }
    );
  }

  const clusters = [
    { x: 138, y: 128, w: 34, h: 20 },
    { x: 258, y: 146, w: 30, h: 18 },
    { x: 204, y: 98, w: 22, h: 14 },
  ];
  for (const c of clusters) {
    for (let gx = 0; gx < 5; gx++) {
      for (let gy = 0; gy < 3; gy++) {
        pts.push({
          cx: Number((c.x - c.w / 2 + (gx / 4) * c.w).toFixed(1)),
          cy: Number((c.y - c.h / 2 + (gy / 2) * c.h).toFixed(1)),
          r: 1.7,
          tone: "accent",
          opacity: 0.92,
        });
      }
    }
  }

  return pts;
})();

export default function LidarFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative size-full min-h-[230px] flex items-center justify-center overflow-hidden rounded-xl bg-slate-100/90 dark:bg-navy-950/90 border border-slate-200 dark:border-blue-500/20"
    >
      <svg
        viewBox="0 0 400 260"
        className="size-full object-contain select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="lidar-fallback-glow" cx="50%" cy="88%" r="72%">
            <stop offset="0%" stopColor="var(--pv-accent-soft)" />
            <stop offset="55%" stopColor="var(--pv-primary-soft)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <rect width="400" height="260" fill="url(#lidar-fallback-glow)" />

        <line
          x1="68"
          y1="236"
          x2="160"
          y2="90"
          stroke="var(--pv-primary)"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="332"
          y1="236"
          x2="240"
          y2="90"
          stroke="var(--pv-primary)"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {[46, 86, 128, 170].map((rx) => (
          <ellipse
            key={rx}
            cx="200"
            cy="228"
            rx={rx * 1.1}
            ry={rx * 0.58}
            fill="none"
            stroke="var(--pv-primary)"
            strokeOpacity="0.25"
            strokeWidth="0.75"
          />
        ))}

        <path
          d="M 200 228 L 228 66 A 164 95 0 0 1 324 126 Z"
          fill="var(--pv-accent-soft)"
        />
        <line
          x1="200"
          y1="228"
          x2="294"
          y2="98"
          stroke="var(--pv-accent)"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        {corridorPoints.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.cx}
            cy={pt.cy}
            r={pt.r}
            fill={pt.tone === "accent" ? "var(--pv-accent)" : "var(--pv-primary)"}
            opacity={pt.opacity}
          />
        ))}

        <rect
          x="116"
          y="112"
          width="44"
          height="30"
          rx="2"
          fill="var(--pv-accent-soft)"
          stroke="var(--pv-accent)"
          strokeOpacity="0.85"
          strokeWidth="1.1"
        />
        <rect
          x="238"
          y="132"
          width="40"
          height="26"
          rx="2"
          fill="var(--pv-primary-soft)"
          stroke="var(--pv-primary)"
          strokeOpacity="0.8"
          strokeWidth="1.1"
        />
        <rect
          x="189"
          y="87"
          width="30"
          height="22"
          rx="2"
          fill="var(--pv-accent-soft)"
          stroke="var(--pv-accent)"
          strokeOpacity="0.75"
          strokeWidth="1.1"
        />

        <circle
          cx="200"
          cy="228"
          r="5"
          fill="var(--pv-accent-soft)"
          stroke="var(--pv-accent)"
          strokeWidth="1.5"
        />
        <circle cx="200" cy="228" r="2" fill="var(--pv-accent)" />
      </svg>
    </div>
  );
}
