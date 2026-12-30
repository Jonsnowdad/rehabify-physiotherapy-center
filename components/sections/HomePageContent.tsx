import type { Locale } from "@/config/site";
import { getDictionary } from "@/content";
import { MovementTicker } from "@/components/motion/MovementTicker";
import { Approach } from "@/components/sections/Approach";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { PatientJourney } from "@/components/sections/PatientJourney";
import { Practitioner } from "@/components/sections/Practitioner";
import { Services } from "@/components/sections/Services";

interface HomePageContentProps {
  locale: Locale;
}

export function HomePageContent({ locale }: HomePageContentProps) {
  const dictionary = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dictionary={dictionary} />
      <MovementTicker
        ariaLabel={dictionary.ticker.ariaLabel}
        items={dictionary.ticker.items}
      />
      <Approach dictionary={dictionary} />
      <Services locale={locale} dictionary={dictionary} />
      <PatientJourney dictionary={dictionary} />
      <Practitioner locale={locale} dictionary={dictionary} />
      <Location locale={locale} dictionary={dictionary} />
      <FinalCTA locale={locale} dictionary={dictionary} />
    </>
  );
}
