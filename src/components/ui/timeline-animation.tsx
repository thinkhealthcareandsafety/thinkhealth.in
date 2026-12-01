"use client";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import type { RefObject } from "react";

type Tag = "div" | "h2" | "h3" | "p" | "span" | "li" | "section";

// Reveals its content once the timeline container scrolls into view, in the order given by animationNum.
export function TimelineContent({
  as = "div",
  animationNum,
  timelineRef,
  customVariants,
  className,
  children,
}: {
  as?: Tag;
  animationNum: number;
  timelineRef: RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
  children?: React.ReactNode;
}) {
  const inView = useInView(timelineRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const fallback: Variants = {
    visible: (i: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.15, duration: 0.6 } }),
    hidden: { y: 20, opacity: 0, filter: "blur(10px)" },
  };
  const M = motion[as];
  return (
    <M
      className={className}
      custom={animationNum}
      variants={customVariants ?? fallback}
      initial={reduce ? false : "hidden"}
      animate={inView || reduce ? "visible" : "hidden"}
    >
      {children}
    </M>
  );
}
