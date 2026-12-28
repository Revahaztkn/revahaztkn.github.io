import { HeroFlow } from "@/components/sections/hero-flow";
import { ContactPanel, ServiceGrid, SkillTable } from "@/components/sections/blocks";
import { ProjectWall } from "@/components/sections/project-wall";
import { ButtonLink, Container, Section, SectionHeading, TextLink } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { technologies } from "@/content/profile";
import { tones, toneStyle } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <div style={toneStyle(tones.blue)}>
        <Container className="grid gap-16 pt-14 pb-20 sm:pt-20 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20 lg:py-16">
          <div>
            <h1 className="display text-[2.5rem] sm:text-6xl xl:text-[4.25rem]">{t.hero.title}</h1>
            <p className="heading mt-7 text-xl sm:text-2xl">{t.slogan}</p>
            <p className="lead mt-4 max-w-xl text-lg text-muted">{t.hero.text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href(locale, { page: "contact" })}>{t.cta.quote}</ButtonLink>
              <ButtonLink href={href(locale, { page: "projects" })} variant="secondary">
                {t.cta.projects}
              </ButtonLink>
            </div>
          </div>
          <HeroFlow flow={t.flow} />
        </Container>
      </div>

      <section aria-labelledby="projects" className="pt-20 sm:pt-28">
        <Container className="[&>div]:mb-8">
          <SectionHeading
            id="projects"
            title={t.home.projectsTitle}
            text={t.home.projectsText}
            action={<TextLink href={href(locale, { page: "projects" })}>{t.cta.allProjects}</TextLink>}
          />
        </Container>
        <ProjectWall locale={locale} level="h3" />
      </section>

      <Section aria-labelledby="about">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <div>
            <h2 id="about" className="display text-3xl sm:text-4xl lg:text-5xl">
              {t.home.aboutTitle}
            </h2>
            <p className="lead mt-8 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{t.home.aboutLead}</p>
            <p className="lead mt-6 max-w-xl text-lg text-muted">{t.home.aboutText}</p>
            <div className="mt-8">
              <TextLink href={href(locale, { page: "about" })}>{t.cta.about}</TextLink>
            </div>
          </div>
          <dl className="self-end border-t border-line">
            {t.home.facts.map((fact) => (
              <div key={fact.title} className="border-b border-line py-6">
                <dt className="heading text-lg">{fact.title}</dt>
                <dd className="mt-1.5 text-muted">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section light aria-labelledby="services">
        <SectionHeading
          id="services"
          title={t.home.servicesTitle}
          text={t.home.servicesText}
          action={<TextLink href={href(locale, { page: "services" })}>{t.cta.allServices}</TextLink>}
        />
        <Reveal>
          <ServiceGrid locale={locale} />
        </Reveal>
      </Section>

      <Section tone={tones.yellow} aria-labelledby="process">
        <SectionHeading id="process" title={t.home.processTitle} text={t.home.processText} />
        <ol className="grid lg:grid-cols-5">
          {t.home.process.map((step, i) => (
            <li
              key={step.name}
              className="relative border-l-2 border-line pb-10 pl-8 last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-8 lg:pr-6 lg:pb-0 lg:pl-0"
            >
              <span
                aria-hidden
                className="absolute top-1.5 -left-[0.5625rem] size-4 rounded-full border-2 border-link bg-bg lg:-top-[0.5625rem] lg:left-0"
              />
              <h3 className="heading text-xl">
                {i + 1}. {step.name}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="technologies">
        <SectionHeading id="technologies" title={t.home.techTitle} />
        <SkillTable groups={technologies[locale]} />
      </Section>

      <Section light aria-labelledby="contact">
        <SectionHeading id="contact" title={t.home.contactTitle} text={t.home.contactText} />
        <ContactPanel locale={locale} />
      </Section>
    </>
  );
}
