interface SectionLabelProps {
  children: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SectionLabel({
  children,
  tone = "light",
  className = "",
}: SectionLabelProps) {
  const colorClass = tone === "dark" ? "text-sage" : "text-muted";
  return (
    <p
      className={`text-xs sm:text-[0.8125rem] font-semibold uppercase tracking-[0.14em] ${colorClass} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
