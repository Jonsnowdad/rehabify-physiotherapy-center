import { ArrowUpRight } from "lucide-react";

interface ServiceRowProps {
  indexLabel: string;
  title: string;
  description: string;
  enquiryNote: string;
  statusTag?: string;
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Editorial horizontal care-area row (Master Bible Section 4.5 & 7.2).
 * Structured for calm scannability, keyboard focusability, and touch accessibility.
 */
export function ServiceRow({
  indexLabel,
  title,
  description,
  enquiryNote,
  statusTag,
  ctaLabel,
  ctaHref,
}: ServiceRowProps) {
  return (
    <article className="group border-b border-border py-7 transition-colors duration-200 first:border-t hover:bg-pale-sage/25 focus-within:bg-pale-sage/25 sm:px-3 sm:py-9">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="flex items-baseline gap-4 lg:col-span-5">
          <span className="shrink-0 text-xs font-semibold tracking-[0.14em] text-muted">
            {indexLabel}
          </span>
          <div>
            {statusTag ? (
              <span className="mb-2 inline-block rounded-full border border-forest/20 bg-pale-sage px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-forest">
                {statusTag}
              </span>
            ) : null}
            <h3 className="text-xl font-semibold tracking-[-0.01em] text-forest sm:text-[1.375rem]">
              {title}
            </h3>
          </div>
        </div>

        <div className="lg:col-span-4">
          <p className="text-[0.96875rem] leading-relaxed text-ink/85">
            {description}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {enquiryNote}
          </p>
        </div>

        <div className="flex lg:col-span-3 lg:justify-end">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-paper px-4 py-2 text-sm font-semibold text-forest no-underline transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-paper"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
