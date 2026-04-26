import "server-only";

import { cacheLife } from "next/cache";
import type { Translations } from "@/types/translations";

// =============================================================================
// Translation Loader (Cached)
// =============================================================================
//
// Loads locale dictionaries from /dictionaries/*.json.
// Uses "use cache" with long lifetime since translations are static JSON files.
// Deduplicated across layout, header, footer, and all pages automatically.
// =============================================================================

const dictionaries: Record<string, () => Promise<Translations>> = {
  ar: () =>
    import("@/dictionaries/ar.json").then(
      (m) => m.default as unknown as Translations,
    ),
  en: () =>
    import("@/dictionaries/en.json").then(
      (m) => m.default as unknown as Translations,
    ),
};

export default async function getTranslation(
  locale: string,
): Promise<Translations> {
  "use cache";
  cacheLife("days");

  const loader = dictionaries[locale] || dictionaries.ar;
  return loader();
}
