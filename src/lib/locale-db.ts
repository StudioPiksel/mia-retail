/**
 * Picks the right field from a DB record based on locale.
 * Falls back to the base (Montenegrin) field if the locale-specific one is empty/null.
 */
export function localField(
  record: Record<string, unknown>,
  field: string,
  locale: string
): string {
  if (locale === "en") {
    const v = record[field + "En"];
    if (typeof v === "string" && v.trim()) return v;
  }
  if (locale === "sq") {
    const v = record[field + "Sq"];
    if (typeof v === "string" && v.trim()) return v;
  }
  return String(record[field] ?? "");
}

/**
 * Picks locale-keyed value from a parsed Settings JSON blob.
 * Falls back to base key if the locale-specific one is empty/null.
 * e.g. localJsonField(hero, "h1", "en") returns hero.h1En ?? hero.h1
 */
export function localJsonField(
  obj: Record<string, unknown>,
  key: string,
  locale: string
): string {
  if (locale === "en") {
    const v = obj[key + "En"];
    if (typeof v === "string" && v.trim()) return v;
  }
  if (locale === "sq") {
    const v = obj[key + "Sq"];
    if (typeof v === "string" && v.trim()) return v;
  }
  return String(obj[key] ?? "");
}
