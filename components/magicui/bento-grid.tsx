"use client";

import { ReactNode, useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn("grid w-full grid-cols-3 gap-3 max-sm:gap-2", className)}
    >
      {children}
    </div>
  );
};

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

interface BentoCardProps {
  className?: string;
  background: ReactNode;
  initial?: HTMLMotionProps<"div">["initial"];
  animate?: HTMLMotionProps<"div">["animate"];
  transition?: HTMLMotionProps<"div">["transition"];
  whileHover?: HTMLMotionProps<"div">["whileHover"];
}

const BentoCard = ({
  className,
  background,
  initial,
  animate,
  transition,
  whileHover,
}: BentoCardProps) => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 900 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const scale = useTransform(
    [springX, springY],
    ([latestX, latestY]: number[]) => 1 - Math.abs(latestX + latestY) / 10000
  );

  const handleDragEnd = () => {
    springX.set(0);
    springY.set(0);
  };

  return (
    <motion.div
      ref={constraintsRef}
      drag={!isMobile}
      dragConstraints={isMobile ? false : constraintsRef}
      dragElastic={isMobile ? false : 0.4}
      dragMomentum={false}
      onDragEnd={isMobile ? undefined : handleDragEnd}
      style={isMobile ? undefined : { x: springX, y: springY, scale }}
      whileHover={whileHover}
      initial={initial}
      animate={animate}
      transition={transition}
      className={cn(
        "relative flex w-full rounded-2xl border border-slate-200/90 dark:border-blue-500/20",
        "transform-gpu bg-white/90 dark:bg-navy-900/90 backdrop-blur-md",
        "shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.22)]",
        "transition-colors duration-300",
        className
      )}
    >
      <div className="w-full h-full">{background}</div>
    </motion.div>
  );
};

export { BentoCard, BentoGrid };
