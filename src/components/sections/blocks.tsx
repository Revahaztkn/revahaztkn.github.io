import { ArrowUpRight, BarChart3, Bot, Cloud, Code2, Megaphone, Search, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { SkillGroup } from "@/content/profile";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { serviceTones, toneStyle, type Tone } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import { coverFor } from "@/lib/covers";
import type { Locale } from "@/lib/i18n";
import { href, serviceKeys, type ProjectKey, type ServiceKey } from "@/lib/routes";
import { contact, mailLink } from "@/lib/site";
import { ButtonLink, Container, cx } from "@/components/ui";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { ContactForm } from "./contact-form";

export const serviceIcons: Record<ServiceKey, LucideIcon> = {
  ai: Bot,
  seo: Search,
  web: Code2,
  marketing: Megaphone,
  data: BarChart3,
  cloud: Cloud,
};

/** Top of every inner page. */
export function PageHeader({
  title,
  text,
  breadcrumb,
  children,
  tone,
  cover,
}: {
  title: string;
  text: string;
  breadcrumb?: { label: string; items: { name: string; href: string }[] };
  children?: ReactNode;
  tone: Tone;
  /** Name of an optional image in public/covers. */
  cover?: string;
}) {
  const image = cover ? coverFor(cover) : null;
  return (
    <div style={toneStyle(tone)}>
      <Container
        className={cx("pt-14 pb-16 sm:pt-20 sm:pb-20", image && "grid items-center gap-12 lg:grid-cols-[1.6fr_1fr]")}
      >
        <div>
          {breadcrumb && (
            <nav aria-label={breadcrumb.label} className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 text-[0.95rem] text-muted">
                {breadcrumb.items.map((item, i) => (
                  <li key={item.href} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden>/</span>}
                    <Link
                      href={item.href}
                      className="inline-flex min-h-10 items-center transition-colors hover:text-fg"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="display max-w-4xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="lead mt-6 max-w-2xl text-lg text-muted sm:text-xl sm:leading-relaxed">{text}</p>
          {children}
        </div>
        {image && (
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:justify-self-end">
            <Image src={image} alt="" fill preload sizes="(min-width: 64rem) 28rem, 100vw" className="object-cover" />
          </div>
        )}
      </Container>
    </div>
  );
}

/** Six services, each in its own colour. */
export function ServiceGrid({ locale, level: Heading = "h3" }: { locale: Locale; level?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {serviceKeys.map((key) => {
        const service = services[key].content[locale];
        const Icon = serviceIcons[key];
        const cover = coverFor(`service-${key}`);
        return (
          <li key={key}>
            <Link
              href={href(locale, { page: "service", key })}
              style={toneStyle(serviceTones[key])}
              className="group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              {cover && (
                <div className="relative block aspect-square overflow-hidden">
                  <Image
                    src={cover}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex grow flex-col p-7 sm:p-8">
                <div className="flex items-start justify-between">
                  <Icon aria-hidden size={cover ? 32 : 56} strokeWidth={1.6} />
                  <div
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full bg-raised transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent"
                  >
                    <ArrowUpRight size={22} />
                  </div>
                </div>
                <Heading className="heading mt-8 text-2xl">{service.name}</Heading>
                <p className="mt-3">{service.summary}</p>
                <ul className="mt-6 space-y-1.5 border-t border-line pt-5 font-medium">
                  {service.items.map((item) => (
                    <li key={item.name}>{item.name}</li>
                  ))}
                </ul>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function StatusLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.95rem] font-medium">
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-link" />
      {children}
    </span>
  );
}

export function ProjectCard({
  project,
  locale,
  wide,
  level: Heading = "h2",
}: {
  project: ProjectKey;
  locale: Locale;
  wide?: boolean;
  level?: "h2" | "h3";
}) {
  const { content, stack } = projects[project];
  const text = content[locale];
  return (
    <article className={cx("group relative", wide && "grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14")}>
      <ProjectVisual project={project} locale={locale} />
      <div className={cx(!wide && "mt-6")}>
        <StatusLabel>{text.status}</StatusLabel>
        <Heading className={cx("heading mt-3", wide ? "text-2xl sm:text-3xl" : "text-2xl")}>
          {/* The link covers the whole card. */}
          <Link
            href={href(locale, { page: "project", key: project })}
            className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-link after:absolute after:inset-0"
          >
            {text.name}
          </Link>
        </Heading>
        <p className="mt-3 max-w-xl text-muted">{text.summary}</p>
        {stack.length > 0 && <p className="mt-4 text-[0.95rem]">{stack.join(", ")}</p>}
      </div>
    </article>
  );
}

export function SkillTable({ groups }: { groups: SkillGroup[] }) {
  return (
    <dl className="border-t border-line">
      {groups.map((group) => (
        <div key={group.name} className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_2.4fr] md:gap-10">
          <dt className="heading text-lg">{group.name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactPanel({ locale, formHeading }: { locale: Locale; formHeading?: boolean }) {
  const t = getDictionary(locale);
  const channels = [
    { name: t.contact.email, value: contact.email, href: mailLink() },
    { name: "LinkedIn", value: "linkedin.com/in/revaztkn", href: contact.linkedin },
    { name: "GitHub", value: "github.com/Revahaztkn", href: contact.github },
  ];
  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div>
        <h2 className="heading text-2xl">{t.contact.direct}</h2>
        <ul className="mt-6 border-t border-line">
          {channels.map((channel) => (
            <li key={channel.name} className="border-b border-line">
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="group block py-4"
              >
                <span className="block text-[0.95rem] text-muted">{channel.name}</span>
                <span className="mt-0.5 block text-lg font-medium break-words transition-colors group-hover:text-link">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative">
        {formHeading && <h2 className="heading mb-8 text-2xl">{t.contact.formTitle}</h2>}
        <ContactForm
          form={t.form}
          services={serviceKeys.map((key) => ({ key, name: services[key].content[locale].name }))}
        />
      </div>
    </div>
  );
}

/** Closing invitation on inner pages. */
export function CallToAction({
  locale,
  title,
  text,
  service,
  tone,
}: {
  locale: Locale;
  title: string;
  text: string;
  service?: ServiceKey;
  tone: Tone;
}) {
  const t = getDictionary(locale);
  const target = href(locale, { page: "contact" }) + (service ? `?service=${service}` : "");
  return (
    <section style={toneStyle(tone)} className="py-20 sm:py-28">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="lead mt-5 text-lg text-muted">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={target}>{t.cta.quote}</ButtonLink>
          <ButtonLink href={mailLink()} external variant="secondary">
            {t.cta.email}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
