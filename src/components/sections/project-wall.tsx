import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import { projectTones, toneStyle } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import { coverFor } from "@/lib/covers";
import type { Locale } from "@/lib/i18n";
import { href, projectKeys, type ProjectKey } from "@/lib/routes";
import { Drawing } from "@/components/visuals/project-visual";
import { ProjectFilter } from "./project-filter";

/** Poster of a project: its cover image when there is one, otherwise the drawing on its own colour. */
function Poster({ project, locale, level: Heading }: { project: ProjectKey; locale: Locale; level: "h2" | "h3" }) {
  const text = projects[project].content[locale];
  const cover = coverFor(project);
  return (
    <Link
      href={href(locale, { page: "project", key: project })}
      style={toneStyle(projectTones[project])}
      className="group relative flex aspect-[2/3] flex-col lg:aspect-[4/7] xl:aspect-[5/8] justify-between overflow-hidden -outline-offset-8"
    >
      {cover && (
        // The image keeps its own 4:5 shape at the bottom; its ground matches the tone, so only the seam is blended.
        <div className="absolute inset-x-0 bottom-0 aspect-[4/5]">
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw"
            className="origin-bottom object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-x-0 -top-px h-[14%] bg-linear-to-b from-bg to-transparent" />
        </div>
      )}
      <div className="relative p-6 sm:p-7">
        <Heading className="heading text-2xl leading-tight lg:text-xl xl:text-[1.7rem]">{text.name}</Heading>
        <p className="mt-2 font-medium">{text.status}</p>
      </div>
      {!cover && (
        <Drawing
          project={project}
          locale={locale}
          className="block h-auto w-full origin-bottom transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </Link>
  );
}

/** All projects edge to edge, filterable by category. */
export function ProjectWall({ locale, level = "h2" }: { locale: Locale; level?: "h2" | "h3" }) {
  const t = getDictionary(locale);
  return (
    <ProjectFilter
      label={t.projects.filter}
      note={t.projects.visualNote}
      categories={t.projects.categories}
      items={projectKeys.map((project) => ({
        key: project,
        category: projects[project].category,
        node: <Poster project={project} locale={locale} level={level} />,
      }))}
    />
  );
}
