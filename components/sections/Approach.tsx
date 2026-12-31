import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface ApproachProps {
  dictionary: SiteDictionary;
}

export function Approach({ dictionary }: ApproachProps) {
  const { approach } = dictionary;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-border bg-paper py-16 sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel>{approach.eyebrow}</SectionLabel>
              <h2
                id="approach-heading"
                className="mt-3.5 max-w-[20ch] text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-forest sm:text-[2.25rem] lg:text-[2.625rem]"
              >
                {approach.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {approach.intro}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-3 lg:mt-16 lg:gap-10 lg:pt-12">
            {approach.pillars.map((pillar) => (
              <li
                key={pillar.number}
                className="flex flex-col border-t-2 border-forest/15 pt-5 md:border-t-0 md:pt-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold tracking-wider text-forest">
                    {pillar.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-clay/65"
                  />
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-border"
                  />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.96875rem] leading-relaxed text-ink/80">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
