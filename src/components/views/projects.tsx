import type { ReactNode } from "react";
import { CallToAction, PageHeader, ProjectCard, StatusLabel } from "@/components/sections/blocks";
import { ProjectWall } from "@/components/sections/project-wall";
import { ButtonLink, Container, Section, TextLink } from "@/components/ui";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { projectTones, tones } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { href, projectKeys, type ProjectKey } from "@/lib/routes";
import { contact } from "@/lib/site";

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.projects.title} text={t.projects.text} tone={tones.pink} />
      <div className="pt-12 pb-10">
        <ProjectWall locale={locale} />
      </div>
      <CallToAction tone={tones.blue} locale={locale} title={t.projects.ctaTitle} text={t.projects.ctaText} />
    </>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-5">
      <dt className="text-[0.95rem] text-muted">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

export function ProjectView({ locale, project }: { locale: Locale; project: ProjectKey }) {
  const t = getDictionary(locale);
  const { content, stack, service, onGithub } = projects[project];
  const text = content[locale];
  const next = projectKeys[(projectKeys.indexOf(project) + 1) % projectKeys.length];

  return (
    <>
      <PageHeader
        tone={projectTones[project]}
        cover={project}
        title={text.name}
        text={text.summary}
        breadcrumb={{
          label: t.breadcrumb,
          items: [
            { name: t.projects.title, href: href(locale, { page: "projects" }) },
            { name: text.name, href: href(locale, { page: "project", key: project }) },
          ],
        }}
      />
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[2.2fr_1fr] lg:gap-16">
          <ProjectVisual project={project} locale={locale} />
          <dl className="border-t border-line lg:self-start">
            <Fact term={t.projects.status}>
              <StatusLabel>{text.status}</StatusLabel>
            </Fact>
            <Fact term={t.projects.kind}>{text.kind}</Fact>
            {stack.length > 0 && <Fact term={t.projects.stack}>{stack.join(", ")}</Fact>}
            <Fact term={t.projects.service}>
              <TextLink href={href(locale, { page: "service", key: service })}>
                {services[service].content[locale].name}
              </TextLink>
            </Fact>
          </dl>
        </div>

        <div className="mt-20 grid gap-14 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            <p className="lead text-xl leading-relaxed">{text.description}</p>
            {onGithub && (
              <ButtonLink href={contact.github} external variant="secondary" className="mt-8">
                {t.cta.github}
              </ButtonLink>
            )}
            <h2 className="heading mt-14 text-2xl">{t.projects.problem}</h2>
            <p className="lead mt-4 text-lg text-muted">{text.problem}</p>
          </div>
          <div>
            <h2 className="heading text-2xl">{t.projects.features}</h2>
            <ul className="mt-6 border-t border-line">
              {text.features.map((feature) => (
                <li key={feature} className="border-b border-line py-4 text-lg">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <Section className="border-t border-line">
        <h2 className="display mb-12 text-3xl sm:text-4xl">{t.projects.next}</h2>
        <ProjectCard project={next} locale={locale} wide level="h3" />
      </Section>
      <CallToAction
        tone={projectTones[project]}
        locale={locale}
        title={t.projects.ctaTitle}
        text={t.projects.ctaText}
        service={service}
      />
    </>
  );
}
