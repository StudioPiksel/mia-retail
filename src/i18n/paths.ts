import { routing } from './routing';

type Locale = (typeof routing.locales)[number];

export function localePath(locale: Locale, internalPath: string): string {
  const pathnames = routing.pathnames as Record<string, string | Record<string, string>>;
  for (const [pattern, translations] of Object.entries(pathnames)) {
    if (pattern === '/') continue;
    const regexStr = '^' + pattern.replace(/\[([^\]]+)\]/g, '([^/]+)') + '$';
    const regex = new RegExp(regexStr);
    const match = internalPath.match(regex);
    if (match) {
      let template: string;
      if (typeof translations === 'string') {
        template = translations;
      } else {
        template = translations[locale] ?? translations['me'] ?? internalPath;
      }
      let i = 1;
      const result = template.replace(/\[([^\]]+)\]/g, () => match[i++] ?? '');
      return `/${locale}${result}`;
    }
  }
  return `/${locale}${internalPath}`;
}
