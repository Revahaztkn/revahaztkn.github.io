import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "@/content/services";
import { toneStyle } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { href, sectionKeys, serviceKeys } from "@/lib/routes";
import { contact, mailLink, siteName } from "@/lib/site";
import { Container } from "@/components/ui";

const linkClass = "inline-flex min-h-10 items-center text-muted transition-colors hover:text-accent";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="heading mb-3 text-base">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const channels = [
    { label: contact.email, href: mailLink() },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
  ];

  return (
    <footer
      style={toneStyle({ bg: "#0b1445", deep: "#18246b", fg: "#ffffff" })}
      className="overflow-hidden pt-16 sm:pt-20"
    >
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1.2fr]">
          <p className="heading max-w-60 text-xl">{t.slogan}</p>
          <Column title={t.footer.pages}>
            <li>
              <Link className={linkClass} href={href(locale, { page: "home" })}>
                {t.nav.home}
              </Link>
            </li>
            {sectionKeys.map((page) => (
              <li key={page}>
                <Link className={linkClass} href={href(locale, { page })}>
                  {t.nav[page]}
                </Link>
              </li>
            ))}
          </Column>
          <Column title={t.footer.services}>
            {serviceKeys.map((key) => (
              <li key={key}>
                <Link className={linkClass} href={href(locale, { page: "service", key })}>
                  {services[key].content[locale].name}
                </Link>
              </li>
            ))}
          </Column>
          <Column title={t.footer.contact}>
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  className={linkClass}
                  href={channel.href}
                  {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </Column>
        </div>
        <p className="mt-16 text-sm text-muted">© 2026 Revaha Öztekin. {t.footer.rights}</p>
      </Container>
      {/* The wordmark is the only logo, so it closes every page at full width. */}
      <p aria-hidden className="wordmark mt-6 select-none text-center text-[8.6vw] leading-none text-accent">
        {siteName}
      </p>
    </footer>
  );
}
