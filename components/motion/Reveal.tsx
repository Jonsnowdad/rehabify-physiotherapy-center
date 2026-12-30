"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Restrained scroll-triggered content reveal.
 * - Identical SSR and client markup (zero hydration mismatch).
 * - Under prefers-reduced-motion: reduce, both MotionConfig reducedMotion="user"
 *   and the .rehabify-reveal CSS media query guarantee immediate opacity: 1 and transform: none.
 * - Uses amount: "some" so tall mobile sections always trigger cleanly.
 */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.48,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={`rehabify-reveal ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
