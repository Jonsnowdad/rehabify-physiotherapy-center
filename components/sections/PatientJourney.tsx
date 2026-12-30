import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PatientJourneyProps {
  dictionary: SiteDictionary;
}

export function PatientJourney({ dictionary }: PatientJourneyProps) {
  const { journey } = dictionary;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="surface-dark bg-deep-forest py-16 text-ivory sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel tone="dark">{journey.eyebrow}</SectionLabel>
              <h2
                id="journey-heading"
                className="mt-3.5 max-w-[20ch] text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-ivory sm:text-[2.25rem] lg:text-[2.625rem]"
              >
                {journey.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-base leading-relaxed text-sage sm:text-[1.0625rem]">
                {journey.intro}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="mt-12 grid gap-8 border-t border-sage/20 pt-10 md:grid-cols-3 lg:mt-16 lg:gap-10 lg:pt-12">
            {journey.steps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col rounded-2xl border border-sage/20 bg-forest/45 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-semibold tracking-tight text-clay">
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-sage/25" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.96875rem] leading-relaxed text-sage">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-10 max-w-3xl border-l-2 border-clay pl-4 text-xs leading-relaxed text-sage sm:text-sm">
            {journey.confirmationNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
