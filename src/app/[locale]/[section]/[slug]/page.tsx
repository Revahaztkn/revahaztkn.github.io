import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui";
import { ProjectView } from "@/components/views/projects";
import { ServiceView } from "@/components/views/services";
import type { Locale } from "@/lib/i18n";
import { projectSlugs, resolveRoute, sectionSlugs, serviceSlugs } from "@/lib/routes";
import { routeJsonLd, routeMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; section: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return [
    ...Object.values(serviceSlugs).map((slug) => ({ section: sectionSlugs.services[locale], slug: slug[locale] })),
    ...Object.values(projectSlugs).map((slug) => ({ section: sectionSlugs.projects[locale], slug: slug[locale] })),
  ];
}

function getRoute(locale: Locale, section: string, slug: string) {
  const route = resolveRoute(locale, section, slug);
  if (route?.page !== "service" && route?.page !== "project") notFound();
  return route;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, section, slug } = await params;
  return routeMetadata(locale, getRoute(locale, section, slug));
}

export default async function DetailPage({ params }: Props) {
  const { locale, section, slug } = await params;
  const route = getRoute(locale, section, slug);
  return (
    <>
      <JsonLd data={routeJsonLd(locale, route)} />
      {route.page === "service" ? (
        <ServiceView locale={locale} service={route.key} />
      ) : (
        <ProjectView locale={locale} project={route.key} />
      )}
    </>
  );
}
