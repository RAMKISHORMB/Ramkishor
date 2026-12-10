"use client";

import React, { useEffect, useState, createContext } from "react";
import { IconArrowNarrowLeft, IconArrowNarrowRight } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import Image, { ImageProps } from "next/image";
import Link from "next/link";
import { ArrowTopRightIcon, GitHubLogoIcon } from "@radix-ui/react-icons";
import ProjectVisual from "../project-laboratory/ProjectVisual";

interface CarouselProps {
  items: React.ReactElement[];
  initialScroll?: number;
}

export type CarouselCardData = {
  slug?: string;
  src?: string;
  title: string;
  category: string;
  summary?: string;
  link?: string;
  linkLabel?: string;
  github?: string;
  tags?: string[];
  featured?: boolean;
};

export const CarouselContext = createContext<{
  onCardClose: (index: number) => void;
  currentIndex: number;
}>({
  onCardClose: () => {},
  currentIndex: 0,
});

export const Carousel = ({ items, initialScroll = 0 }: CarouselProps) => {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const checkScrollability = React.useCallback(() => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 2);
    }
  }, []);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
  }, [initialScroll, checkScrollability]);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  const isMobile = () => {
    return typeof window !== "undefined" && window.innerWidth < 768;
  };

  const handleCardClose = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = isMobile() ? 256 : 416;
      const gap = 28;
      const scrollPosition = (cardWidth + gap) * (index + 1);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollLeft();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollRight();
    }
  };

  return (
    <CarouselContext.Provider
      value={{ onCardClose: handleCardClose, currentIndex }}
    >
      <div
        className="relative w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 rounded-3xl"
        role="region"
        aria-label="Engineering projects carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div
          className="flex w-full overflow-x-scroll overscroll-x-auto md:py-5 scroll-smooth no-scrollbar"
          ref={carouselRef}
          onScroll={checkScrollability}
        >
          <div
            className={cn(
              "flex flex-row justify-start gap-6 pl-4 my-3",
              "max-w-7xl mx-auto"
            )}
          >
            {items.map((item, index) => (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: prefersReducedMotion ? 0 : 0.35,
                    delay: prefersReducedMotion ? 0 : 0.06 * index,
                    ease: "easeOut",
                  },
                }}
                key={"card" + index}
                className="last:pr-[5%] md:last:pr-[10%] rounded-3xl"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 absolute -top-11 right-3">
          <button
            type="button"
            aria-label="Scroll projects left"
            className="relative z-40 h-10 w-10 rounded-full bg-white dark:bg-navy-850 border border-slate-200 dark:border-blue-500/25 flex items-center justify-center disabled:opacity-40 transition-colors hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
          >
            <IconArrowNarrowLeft className="h-5 w-5 text-slate-700 dark:text-cyan-300" />
          </button>
          <button
            type="button"
            aria-label="Scroll projects right"
            className="relative z-40 h-10 w-10 rounded-full bg-white dark:bg-navy-850 border border-slate-200 dark:border-blue-500/25 flex items-center justify-center disabled:opacity-40 transition-colors hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            onClick={scrollRight}
            disabled={!canScrollRight}
          >
            <IconArrowNarrowRight className="h-5 w-5 text-slate-700 dark:text-cyan-300" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const Card = ({
  card,
}: {
  card: CarouselCardData;
  index?: number;
  layout?: boolean;
}) => {
  return (
    <article className="rounded-3xl h-[27rem] w-72 md:h-[32rem] md:w-[25rem] overflow-hidden flex flex-col justify-between relative transition-all duration-300 group p-1.5 bg-slate-200/80 dark:bg-blue-500/15 border border-slate-200 dark:border-blue-500/25 hover:border-cyan-400/60">
      <div className="size-full rounded-2xl bg-white dark:bg-navy-900 relative overflow-hidden flex flex-col justify-between p-5 sm:p-6">
        {card.src && (
          <BlurImage
            src={card.src}
            alt={card.title}
            fill
            className="object-cover absolute inset-0 size-full z-0 opacity-20"
          />
        )}

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-semibold">
              {card.category}
            </p>
            {card.featured && (
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-cyan-300 border border-blue-500/30 dark:border-cyan-400/30 shrink-0">
                Featured
              </span>
            )}
          </div>

          {card.slug && <ProjectVisual slug={card.slug} compact />}

          <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white font-glancyr700 leading-tight">
            {card.title}
          </h3>

          {card.summary && (
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
              {card.summary}
            </p>
          )}
        </div>

        <div className="relative z-10 space-y-3.5">
          {card.tags && card.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800/90 text-slate-700 dark:text-cyan-100 border border-slate-200 dark:border-blue-500/25"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-blue-500/20">
            {card.github && (
              <Link
                href={card.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-navy-800 dark:text-cyan-200 border border-transparent dark:border-cyan-400/30 hover:bg-blue-600 dark:hover:bg-blue-600/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <GitHubLogoIcon className="size-3.5" />
                <span>GitHub</span>
                <ArrowTopRightIcon className="size-3.5" />
              </Link>
            )}
            {card.link && (
              <Link
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>{card.linkLabel ?? "Project Demo"}</span>
                <ArrowTopRightIcon className="size-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const BlurImage = ({
  height,
  width,
  src,
  className,
  alt,
  ...rest
}: ImageProps) => {
  const [isLoading, setLoading] = useState(true);
  return (
    <Image
      className={cn(
        "transition duration-300",
        isLoading ? "blur-sm" : "blur-0",
        className
      )}
      onLoad={() => setLoading(false)}
      src={src}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      alt={alt ? alt : "Project visual"}
      {...rest}
    />
  );
};
