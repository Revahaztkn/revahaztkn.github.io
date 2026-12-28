import type { Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/ui/reveal";
import { getDictionary } from "@/content/ui";
import { archivo } from "@/lib/font";
import { isLocale, locales } from "@/lib/i18n";
import { href, sectionKeys } from "@/lib/routes";

export const dynamicParams = false;
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale} className={archivo.variable}>
      <body className="antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a
          href="#main"
          className="absolute top-3 left-3 z-50 -translate-y-20 rounded-lg bg-accent px-5 py-3 font-semibold text-white focus:translate-y-0"
        >
          {t.skip}
        </a>
        <Header
          locale={locale}
          homeHref={href(locale, { page: "home" })}
          contactHref={href(locale, { page: "contact" })}
          links={sectionKeys.map((page) => ({ href: href(locale, { page }), label: t.nav[page] }))}
          quoteLabel={t.cta.quote}
          menu={t.menu}
          languageLabel={t.language.label}
        />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </MotionProvider>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
