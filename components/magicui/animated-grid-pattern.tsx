"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

interface Square {
  id: number;
  pos: [number, number];
}

interface GridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: number | string;
  numSquares?: number;
  className?: string;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
}

function generateSquares(
  count: number,
  dimensions: { width: number; height: number },
  cellWidth: number,
  cellHeight: number
): Square[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    pos: [
      Math.floor((Math.random() * dimensions.width) / cellWidth),
      Math.floor((Math.random() * dimensions.height) / cellHeight),
    ],
  }));
}

export function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 10,
  numSquares = 18,
  className,
  maxOpacity = 0.5,
  duration = 4,
  repeatDelay = 0,
  ...props
}: GridPatternProps) {
  const id = useId();
  const containerRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [squares, setSquares] = useState<Square[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const getPos = (): [number, number] => [
    Math.floor((Math.random() * dimensions.width) / width),
    Math.floor((Math.random() * dimensions.height) / height),
  ];

  const updateSquarePosition = (squareId: number) => {
    if (prefersReducedMotion) return;
    setSquares((currentSquares) =>
      currentSquares.map((sq) =>
        sq.id === squareId
          ? {
              ...sq,
              pos: getPos(),
            }
          : sq
      )
    );
  };

  useEffect(() => {
    const current = containerRef.current;
    if (!current || prefersReducedMotion) return;

    let rafId: number | null = null;
    const resizeObserver = new ResizeObserver((entries) => {
      const latest = entries[entries.length - 1];
      if (!latest) return;
      const nextDimensions = {
        width: latest.contentRect.width,
        height: latest.contentRect.height,
      };
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setDimensions(nextDimensions);
        if (nextDimensions.width && nextDimensions.height) {
          setSquares(generateSquares(numSquares, nextDimensions, width, height));
        }
      });
    });

    resizeObserver.observe(current);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.unobserve(current);
    };
  }, [numSquares, width, height, prefersReducedMotion]);

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-cyan-400/20 stroke-blue-400/20",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      {!prefersReducedMotion && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(({ pos: [sqX, sqY], id: sqId }, index) => (
            <motion.rect
              initial={{ opacity: 0 }}
              animate={{ opacity: maxOpacity }}
              transition={{
                duration,
                repeat: 1,
                delay: index * 0.1,
                repeatDelay,
                repeatType: "reverse",
              }}
              onAnimationComplete={() => updateSquarePosition(sqId)}
              key={`${sqX}-${sqY}-${index}`}
              width={width - 1}
              height={height - 1}
              x={sqX * width + 1}
              y={sqY * height + 1}
              fill="currentColor"
              strokeWidth="0"
            />
          ))}
        </svg>
      )}
    </svg>
  );
}

export default GridPattern;
