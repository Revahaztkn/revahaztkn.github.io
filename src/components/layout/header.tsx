"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { siteName } from "@/lib/site";
import { Container, cx } from "@/components/ui";
import { LanguageSwitch } from "./language-switch";

type Props = {
  locale: Locale;
  links: { href: string; label: string }[];
  homeHref: string;
  contactHref: string;
  quoteLabel: string;
  menu: Dictionary["menu"];
  languageLabel: string;
};

export function Header({ locale, links, homeHref, contactHref, quoteLabel, menu, languageLabel }: Props) {
  const pathname = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <Container className="flex h-18 items-center justify-between gap-2 sm:gap-4">
        <Link href={homeHref} onClick={() => setOpen(false)} className="wordmark text-[clamp(0.75rem,4.05vw,0.95rem)] whitespace-nowrap sm:text-lg">
          {siteName}
        </Link>

        <nav aria-label={menu.label} className="hidden lg:block">
          <ul className="flex gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cx(
                    "flex h-11 items-center rounded-lg px-4 text-[0.95rem] font-medium transition-colors",
                    isActive(link.href) ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <LanguageSwitch locale={locale} label={languageLabel} />
          <Link
            href={contactHref}
            className="hidden h-10 items-center rounded-lg bg-accent px-5 text-[0.95rem] font-semibold text-on-accent transition-colors hover:bg-accent-hover lg:flex"
          >
            {quoteLabel}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? menu.close : menu.open}
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-lg text-fg lg:hidden"
          >
            {open ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-bg lg:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between gap-10 py-8">
          <nav aria-label={menu.label}>
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="display block py-5 text-3xl"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href={contactHref}
            onClick={() => setOpen(false)}
            className="flex min-h-14 items-center justify-center rounded-lg bg-accent text-lg font-semibold text-on-accent"
          >
            {quoteLabel}
          </Link>
        </Container>
      </div>
    </header>
  );
}
