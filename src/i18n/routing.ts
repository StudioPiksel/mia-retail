import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['me', 'en', 'sq'] as const,
  defaultLocale: 'me',
  pathnames: {
    '/': '/',
    '/o-nama': { me: '/o-nama', en: '/about-us', sq: '/rreth-nesh' },
    '/dizajn-enterijera': { me: '/dizajn-enterijera', en: '/interior-design', sq: '/dizajni-i-interierit' },
    '/pomoc-u-izboru': { me: '/pomoc-u-izboru', en: '/selection-guide', sq: '/keshilli-per-zgjedhje' },
    '/reference': { me: '/reference', en: '/references', sq: '/referencat' },
    '/realizacije': { me: '/realizacije', en: '/projects', sq: '/projektet' },
    '/kontakt': { me: '/kontakt', en: '/contact', sq: '/kontakt' },
    '/blog': { me: '/blog', en: '/blog', sq: '/blog' },
    '/katalog': { me: '/katalog', en: '/catalogue', sq: '/katalogu' },
    '/rjesenja/[slug]': { me: '/rjesenja/[slug]', en: '/solutions/[slug]', sq: '/zgjidhjet/[slug]' },
    '/proizvodi/[slug]': { me: '/proizvodi/[slug]', en: '/products/[slug]', sq: '/produktet/[slug]' },
  }
});

export type AppPathnames = keyof typeof routing.pathnames;
