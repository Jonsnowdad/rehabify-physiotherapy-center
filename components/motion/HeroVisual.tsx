"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface HeroVisualProps {
  alt: string;
  caption: string;
}

/**
 * Stage 5 enhanced abstract architectural & human-movement visual.
 * - Lightweight inline SVG with layered 3D-inspired depth (zero WebGL/Three.js overhead).
 * - Hydration-safe: ambient classes activate only after client mount + in-view check,
 *   while CSS @media (prefers-reduced-motion: reduce) guarantees static rendering from first paint.
 */
export function HeroVisual({ alt, caption }: HeroVisualProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { margin: "50px" });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const shouldAnimate = isInView && !reducedMotion;

  return (
    <figure
      ref={containerRef}
      data-motion-state={shouldAnimate ? "active" : "static"}
      className="relative"
    >
      <div
        style={{ contain: "paint" }}
        className="group relative overflow-hidden rounded-[1.75rem] border border-forest/15 bg-deep-forest p-6 shadow-sm transition-transform duration-300 sm:p-8"
      >
        {/* Subtle warm ivory & clay ambient light fields */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-sage/18 blur-3xl ${
            shouldAnimate ? "rehabify-ambient-glow" : ""
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-clay/20 blur-3xl ${
            shouldAnimate ? "rehabify-ambient-glow-delayed" : ""
          }`}
        />

        <svg
          role="img"
          aria-label={alt}
          viewBox="0 0 440 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-auto w-full"
        >
          <title>{alt}</title>

          {/* Architectural framing guides */}
          <rect
            x="24"
            y="24"
            width="392"
            height="452"
            rx="24"
            stroke="#A9B9A5"
            strokeOpacity="0.18"
            strokeWidth="1"
          />

          {/* Orbital rhythm rings (slow transform rotation paused offscreen & in reduced motion) */}
          <g
            style={{ transformOrigin: "228px 242px" }}
            className={shouldAnimate ? "rehabify-orbit-slow" : ""}
          >
            <circle
              cx="228"
              cy="242"
              r="166"
              stroke="#A9B9A5"
              strokeOpacity="0.18"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </g>

          <circle
            cx="228"
            cy="242"
            r="118"
            stroke="#F6F3EC"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          <g
            style={{ transformOrigin: "224px 252px" }}
            className={shouldAnimate ? "rehabify-orbit-reverse" : ""}
          >
            <ellipse
              cx="224"
              cy="252"
              rx="154"
              ry="88"
              transform="rotate(-24 224 252)"
              stroke="#B87960"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
          </g>

          {/* Abstract kinetic spine & balanced posture arcs */}
          <g className={shouldAnimate ? "rehabify-float-gentle" : ""}>
            <path
              d="M148 416C150 356 178 312 204 268C230 224 252 178 246 112"
              stroke="#F6F3EC"
              strokeWidth="2.75"
              strokeLinecap="round"
            />
            <path
              d="M178 424C182 368 206 326 232 282C258 238 282 192 276 126"
              stroke="#A9B9A5"
              strokeOpacity="0.72"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M122 394C132 344 160 302 188 260C214 222 232 180 224 128"
              stroke="#B87960"
              strokeOpacity="0.88"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Secondary shoulder / kinetic balance sweep */}
            <path
              d="M108 214C156 184 218 176 286 196C312 204 334 216 350 230"
              stroke="#F6F3EC"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M96 306C154 274 226 270 306 296C326 302 344 312 358 324"
              stroke="#A9B9A5"
              strokeOpacity="0.38"
              strokeWidth="1.25"
              strokeLinecap="round"
            />

            {/* Articulated equilibrium nodes along the movement axis */}
            <circle cx="246" cy="112" r="8" fill="#F6F3EC" />
            <circle
              cx="246"
              cy="112"
              r="16"
              stroke="#F6F3EC"
              strokeOpacity="0.32"
              strokeWidth="1.25"
            />
            <circle cx="235" cy="186" r="5" fill="#B87960" />
            <circle cx="212" cy="252" r="6.5" fill="#F6F3EC" />
            <circle
              cx="212"
              cy="252"
              r="13"
              stroke="#A9B9A5"
              strokeOpacity="0.48"
              strokeWidth="1"
            />
            <circle cx="179" cy="322" r="5" fill="#A9B9A5" />
            <circle cx="152" cy="392" r="4.5" fill="#F6F3EC" fillOpacity="0.8" />
          </g>

          {/* Calm editorial horizon baseline */}
          <line
            x1="76"
            y1="428"
            x2="364"
            y2="428"
            stroke="#A9B9A5"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 mt-4 flex items-center justify-between border-t border-sage/20 pt-3.5 text-[0.75rem] text-sage">
          <span>{caption}</span>
        </div>
      </div>
    </figure>
  );
}
