"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { translatePath } from "@/lib/routes";
import { cx } from "@/components/ui";

const names: Record<Locale, string> = { tr: "Türkçe", en: "English" };

/** Links to the same page in the other language and remembers the choice for the next visit. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <div role="group" aria-label={label} className="flex rounded-lg border border-line p-0.5">
      {locales.map((target) => (
        <Link
          key={target}
          href={translatePath(pathname, target)}
          hrefLang={target}
          lang={target}
          scroll={false}
          aria-label={`${target.toUpperCase()}, ${names[target]}`}
          aria-current={target === locale ? "true" : undefined}
          onClick={() => {
            document.cookie = `locale=${target};path=/;max-age=31536000;samesite=lax`;
          }}
          className={cx(
            "flex h-9 min-w-8 items-center justify-center rounded-md px-1 min-[23rem]:min-w-10 min-[23rem]:px-2 text-sm font-semibold uppercase transition-colors",
            target === locale ? "bg-raised text-fg" : "text-muted hover:text-fg",
          )}
        >
          {target}
        </Link>
      ))}
    </div>
  );
}
