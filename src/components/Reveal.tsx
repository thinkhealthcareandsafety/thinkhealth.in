"use client";
import { motion, useReducedMotion } from "motion/react";

// Fades content up as it scrolls into view. Server and client render the same starting style,
// so there is no hydration mismatch; reduced-motion visitors just get an instant reveal.
export default function Reveal({ children, delay = 0, y = 24, className, as = "div", off = false }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section"; off?: boolean }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (off) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}
