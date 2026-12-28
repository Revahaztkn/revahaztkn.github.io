import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Container, buttonStyles } from "@/components/ui";
import { archivo } from "@/lib/font";
import { siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı / Page not found | Revaha Öztekin",
};

/** Served outside the [locale] layout, so it speaks both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={archivo.variable}>
      <body className="antialiased">
        <Container className="flex min-h-dvh flex-col justify-between py-8">
          <p className="wordmark text-lg">{siteName}</p>
          <main className="py-16">
            <h1 className="display text-4xl sm:text-6xl">Sayfa bulunamadı</h1>
            <p className="mt-5 text-lg text-muted">Adres değişmiş veya yanlış yazılmış olabilir.</p>
            <p lang="en" className="mt-1 text-lg text-muted">
              Page not found. The address may have changed or been mistyped.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/tr" className={buttonStyles.primary}>
                Ana sayfaya dön
              </Link>
              <Link href="/en" lang="en" className={buttonStyles.secondary}>
                Go to the home page
              </Link>
            </div>
          </main>
          <span />
        </Container>
      </body>
    </html>
  );
}
