interface BrandMarkProps {
  tone?: "light" | "dark";
}

/**
 * Minimal typographic wordmark + geometric movement arc emblem.
 * Replaced or paired with client-supplied vector logo once approved.
 */
export function BrandMark({ tone = "light" }: BrandMarkProps) {
  const strokeColor = tone === "dark" ? "#F6F3EC" : "#173B32";
  const accentColor = "#B87960";
  const textColor = tone === "dark" ? "text-ivory" : "text-forest";
  const subColor = tone === "dark" ? "text-sage" : "text-muted";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="28"
          height="28"
          rx="8"
          stroke={strokeColor}
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M9.5 22C10.5 15.5 14 10.5 20.5 8.5"
          stroke={strokeColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12.5 22C14.2 17.5 17 14.5 21 13"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="19.5" cy="8.7" r="2" fill={strokeColor} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.0625rem] font-bold tracking-[0.06em] uppercase ${textColor}`}
        >
          Rehabify{" "}
        </span>
        <span className={`mt-0.5 text-[0.625rem] font-medium tracking-[0.12em] uppercase ${subColor}`}>
          Physiotherapy
        </span>
      </span>
    </span>
  );
}
