import { Check } from "lucide-react";
import Link from "next/link";
import { CallToAction, PageHeader, ProjectCard, ServiceGrid, serviceIcons } from "@/components/sections/blocks";
import { ButtonLink, Container, Section } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/content/services";
import { serviceTones, tones } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { href, serviceKeys, type ServiceKey } from "@/lib/routes";

export function ServicesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.services.title} text={t.services.text} tone={tones.violet} />
      <Section light>
        <ServiceGrid locale={locale} level="h2" />
      </Section>
      <CallToAction tone={tones.blue} locale={locale} title={t.home.contactTitle} text={t.home.contactText} />
    </>
  );
}

export function ServiceView({ locale, service }: { locale: Locale; service: ServiceKey }) {
  const t = getDictionary(locale);
  const { content, projects } = services[service];
  const text = content[locale];

  return (
    <>
      <PageHeader
        tone={serviceTones[service]}
        cover={`service-${service}`}
        title={text.title}
        text={text.description}
        breadcrumb={{
          label: t.breadcrumb,
          items: [
            { name: t.services.title, href: href(locale, { page: "services" }) },
            { name: text.name, href: href(locale, { page: "service", key: service }) },
          ],
        }}
      >
        <div className="mt-10">
          <ButtonLink href={`${href(locale, { page: "contact" })}?service=${service}`}>{t.cta.quote}</ButtonLink>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <h2 className="display text-3xl sm:text-4xl">{t.services.includes}</h2>
          <dl className="border-t border-line">
            {text.items.map((item) => (
              <div key={item.name} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[1fr_1.5fr] sm:gap-8">
                <dt className="heading text-lg">{item.name}</dt>
                <dd className="text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section light>
        <div className="grid gap-14 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            <h2 className="display text-3xl sm:text-4xl">{t.services.problems}</h2>
            <ul className="mt-8 border-t border-line">
              {text.problems.map((problem) => (
                <li key={problem} className="border-b border-line py-4 text-lg text-muted">
                  {problem}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl sm:text-4xl">{t.services.benefits}</h2>
            <ul className="mt-8 border-t border-line">
              {text.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 border-b border-line py-4 text-lg">
                  <Check aria-hidden size={22} className="mt-1 shrink-0 text-link" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="display text-3xl sm:text-4xl">{t.services.approach}</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {text.approach.map((step, i) => (
            <li key={step.name} className="border-t-2 border-link pt-5">
              <h3 className="heading text-lg">
                {i + 1}. {step.name}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 rounded-2xl bg-raised p-7 sm:p-10">
          <h2 className="heading text-xl">{t.services.background}</h2>
          <p className="lead mt-3 max-w-3xl text-lg text-muted">{text.background}</p>
        </div>
      </Section>

      <Section className="border-t border-line">
        <h2 className="display text-3xl sm:text-4xl">{t.services.related}</h2>
        <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-10">
          {projects.map((project) => (
            <Reveal key={project}>
              <ProjectCard project={project} locale={locale} level="h3" />
            </Reveal>
          ))}
        </div>
      </Section>

      <nav aria-labelledby="other-services" className="border-t border-line py-16">
        <Container>
          <h2 id="other-services" className="heading text-xl">
            {t.services.other}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {serviceKeys
              .filter((key) => key !== service)
              .map((key) => {
                const Icon = serviceIcons[key];
                return (
                  <li key={key}>
                    <Link
                      href={href(locale, { page: "service", key })}
                      className="flex min-h-12 items-center gap-3 rounded-lg border border-line px-5 transition-colors hover:border-muted hover:bg-raised"
                    >
                      <Icon aria-hidden size={20} className="text-link" />
                      {services[key].content[locale].name}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </Container>
      </nav>

      <CallToAction
        tone={serviceTones[service]}
        locale={locale}
        title={t.services.ctaTitle}
        text={t.services.ctaText}
        service={service}
      />
    </>
  );
}
