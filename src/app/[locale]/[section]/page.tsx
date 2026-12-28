import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui";
import { AboutView } from "@/components/views/about";
import { ContactView } from "@/components/views/contact";
import { ProjectsView } from "@/components/views/projects";
import { ServicesView } from "@/components/views/services";
import type { Locale } from "@/lib/i18n";
import { resolveRoute, sectionKeys, sectionSlugs, type SectionKey } from "@/lib/routes";
import { routeJsonLd, routeMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; section: string }> };

const views: Record<SectionKey, (props: { locale: Locale }) => React.ReactNode> = {
  services: ServicesView,
  projects: ProjectsView,
  about: AboutView,
  contact: ContactView,
};

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return sectionKeys.map((key) => ({ section: sectionSlugs[key][locale] }));
}

function getRoute(locale: Locale, section: string) {
  const route = resolveRoute(locale, section);
  if (!route || !(route.page in views)) notFound();
  return route as { page: SectionKey };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, section } = await params;
  return routeMetadata(locale, getRoute(locale, section));
}

export default async function SectionPage({ params }: Props) {
  const { locale, section } = await params;
  const route = getRoute(locale, section);
  const View = views[route.page];
  return (
    <>
      <JsonLd data={routeJsonLd(locale, route)} />
      <View locale={locale} />
    </>
  );
}
