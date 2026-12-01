"use client";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: string) {
    // Replace the locale segment in the pathname
    // pathname is like /me/kontakt or /en/blog etc.
    const segments = pathname.split("/");
    segments[1] = next; // replace locale segment
    const newPath = segments.join("/") || "/";
    startTransition(() => router.replace(newPath));
  }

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
          {loc === "me" ? "MNE" : "ENG"}
        </button>
      ))}
    </div>
  );
}
