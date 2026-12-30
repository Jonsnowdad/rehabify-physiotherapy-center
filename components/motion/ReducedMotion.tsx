"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

interface ReducedMotionProviderProps {
  children: ReactNode;
}

/**
 * Root motion accessibility provider (Master Bible Section 6 & 7.2).
 * Automatically respects OS-level prefers-reduced-motion settings globally.
 */
export function ReducedMotionProvider({
  children,
}: ReducedMotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
