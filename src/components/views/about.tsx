import { CallToAction, PageHeader, SkillTable } from "@/components/sections/blocks";
import { Container, Section } from "@/components/ui";
import { courses, education, experience, languages, skills } from "@/content/profile";
import { tones } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.about.title} text={t.about.lead} tone={tones.orange} />
      <Container className="grid gap-8 py-20 md:grid-cols-2 md:gap-12 lg:gap-20">
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="lead text-lg leading-relaxed">
            {paragraph}
          </p>
        ))}
      </Container>

      <Section light aria-labelledby="experience">
        <h2 id="experience" className="display text-3xl sm:text-4xl lg:text-5xl">
          {t.about.experience}
        </h2>
        <ol className="mt-12 border-t border-line">
          {experience[locale].map((job) => (
            <li key={job.org} className="grid gap-5 border-b border-line py-9 md:grid-cols-[1fr_1.9fr] md:gap-12">
              <div>
                <h3 className="heading text-xl">{job.org}</h3>
                <p className="mt-1.5 text-muted">
                  {job.period}
                  {job.place && (
                    <>
                      <br />
                      {job.place}
                    </>
                  )}
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">{job.role}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-link">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-3xl sm:text-4xl">{t.about.education}</h2>
            <ul className="mt-8 border-t border-line">
              {education[locale].map((item) => (
                <li key={item.title} className="border-b border-line py-6">
                  <h3 className="heading text-lg">{item.title}</h3>
                  <p className="mt-1">{item.org}</p>
                  <p className="mt-1 text-muted">{item.period}</p>
                  {item.text && <p className="mt-2 text-muted">{item.text}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl sm:text-4xl">{t.about.courses}</h2>
            <ul className="mt-8 border-t border-line">
              {courses[locale].map((course) => (
                <li key={course} className="border-b border-line py-4 text-lg">
                  {course}
                </li>
              ))}
            </ul>
            <h2 className="heading mt-12 text-2xl">{t.about.languages}</h2>
            <dl className="mt-5 space-y-2 text-lg">
              {languages[locale].map((language) => (
                <div key={language.name} className="flex gap-3">
                  <dt>{language.name}</dt>
                  <dd className="text-muted">{language.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line" aria-labelledby="skills">
        <h2 id="skills" className="display mb-12 text-3xl sm:text-4xl lg:text-5xl">
          {t.about.skills}
        </h2>
        <SkillTable groups={skills[locale]} />
      </Section>
      <CallToAction tone={tones.blue} locale={locale} title={t.about.ctaTitle} text={t.about.ctaText} />
    </>
  );
}
