"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

interface MovementTickerProps {
  ariaLabel: string;
  items: readonly string[];
}

/**
 * Restrained horizontal editorial ticker (Master Bible Section 6.2).
 * - Uses pure CSS motion-safe / motion-reduce visibility to guarantee zero
 *   SSR/client hydration mismatch while collapsing to a static wrapped label
 *   strip under prefers-reduced-motion: reduce.
 * - Pauses automatically when offscreen (useInView) or hovered/focused.
 */
export function MovementTicker({ ariaLabel, items }: MovementTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "40px" });

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className="group overflow-x-clip border-b border-border bg-pale-sage/55 py-4"
    >
      {/* Static editorial fallback visible only under prefers-reduced-motion */}
      <div className="site-container hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest motion-reduce:flex">
        {items.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-6">
            <span>{item}</span>
            {idx < items.length - 1 ? (
              <span aria-hidden="true" className="text-clay">
                ·
              </span>
            ) : null}
          </span>
        ))}
      </div>

      {/* Slow horizontal loop hidden under prefers-reduced-motion */}
      <div
        className={`flex w-max items-center whitespace-nowrap motion-reduce:hidden ${
          isInView ? "rehabify-ticker-track" : ""
        }`}
      >
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-8 pr-8 text-xs font-semibold uppercase tracking-[0.14em] text-forest"
          >
            {items.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="inline-flex items-center gap-8"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-clay">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
