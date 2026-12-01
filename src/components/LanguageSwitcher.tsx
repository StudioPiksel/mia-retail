"use client";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: (typeof routing.locales)[number]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    startTransition(() => router.replace(pathname as any, { locale: next }));
  }

  const labels: Record<string, string> = { me: "MNE", en: "ENG", sq: "SHQ" };

  return (
    <div className="lang-switcher" aria-label="Language switcher">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={`lang-btn${locale === loc ? " lang-btn--active" : ""}`}
          disabled={isPending || locale === loc}
          aria-current={locale === loc ? "true" : undefined}
        >
          {labels[loc] ?? loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
