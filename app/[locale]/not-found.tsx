import { getLocalePath } from "@/config/site";
import { getDictionary } from "@/content";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function LocaleNotFound() {
  const en = getDictionary("en");

  return (
    <section className="py-20 sm:py-28">
      <div className="site-container max-w-2xl text-center">
        <SectionLabel>{en.notFound.eyebrow}</SectionLabel>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          {en.notFound.heading}
        </h1>
        <p className="mt-4 text-base text-muted">{en.notFound.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={getLocalePath("en")} variant="primary" size="lg">
            {en.notFound.homeCta}
          </Button>
          <Button href={getLocalePath("hi")} variant="secondary" size="lg">
            {en.notFound.altLocaleCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
