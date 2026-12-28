import { projects } from "@/content/projects";
import { projectTones, toneStyle } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import type { ProjectKey } from "@/lib/routes";
import { scenes } from "./scenes";

/** The bare illustration; it takes its accent from the surrounding tone. */
export function Drawing({ project, locale, className }: { project: ProjectKey; locale: Locale; className?: string }) {
  const Scene = scenes[project];
  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label={projects[project].content[locale].visualAlt}
      className={className}
    >
      <Scene locale={locale} />
    </svg>
  );
}

/** Illustration on the project's colour. The caption always states that it is not a screenshot. */
export function ProjectVisual({
  project,
  locale,
  className,
}: {
  project: ProjectKey;
  locale: Locale;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div style={toneStyle(projectTones[project])} className="overflow-hidden rounded-xl">
        <Drawing project={project} locale={locale} className="block h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{getDictionary(locale).projects.visualNote}</figcaption>
    </figure>
  );
}
