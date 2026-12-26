import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { ru } from "./ru";
import { en } from "./en";
import { sr } from "./sr";
import { fr } from "./fr";
import { uk } from "./uk";
import { de } from "./de";

export const dictionaries: Record<Locale, Dictionary> = { ru, en, sr, fr, uk, de };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, WorkCopy, CategoryCopy } from "./types";
export * from "./config";
