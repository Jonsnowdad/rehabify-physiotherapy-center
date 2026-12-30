import { siteConfig } from "@/config/site";
import type { SiteDictionary } from "@/content";

interface StagingNoticeProps {
  dictionary: SiteDictionary;
}

export function StagingNotice({ dictionary }: StagingNoticeProps) {
  if (!siteConfig.isStagingPreview) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-forest/15 bg-pale-sage px-4 py-2 text-center text-xs text-forest"
    >
      <div className="site-container flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
        <span className="font-bold uppercase tracking-wider">
          {dictionary.stagingBanner.label}:
        </span>
        <span className="text-ink/90">{dictionary.stagingBanner.message}</span>
      </div>
    </div>
  );
}
