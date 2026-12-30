import type { Locale } from "@/config/site";
import { enDictionary } from "./en";
import { hiDictionary } from "./hi";
import type { SiteDictionary } from "./types";

const DICTIONARIES: Record<Locale, SiteDictionary> = {
  en: enDictionary,
  hi: hiDictionary,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale];
}

export type { SiteDictionary };
