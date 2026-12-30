import { Image as ImageIcon } from "lucide-react";

interface PlaceholderFrameProps {
  title: string;
  note: string;
  aspectClass?: string;
  className?: string;
}

/**
 * Honest architectural staging placeholder for pending client photography.
 * Never fabricates staff, patients, or clinic premises.
 */
export function PlaceholderFrame({
  title,
  note,
  aspectClass = "aspect-[4/3]",
  className = "",
}: PlaceholderFrameProps) {
  return (
    <div
      role="img"
      aria-label={`${title}. ${note}`}
      className={`relative flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest/25 bg-pale-sage/60 p-6 text-center ${aspectClass} ${className}`.trim()}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-forest/15 bg-paper text-forest">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-forest">{title}</p>
      <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted">{note}</p>
    </div>
  );
}
