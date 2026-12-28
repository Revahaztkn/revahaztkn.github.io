import type { Metadata } from "next";
import { JsonLd } from "@/components/ui";
import { HomeView } from "@/components/views/home";
import type { Locale } from "@/lib/i18n";
import { routeJsonLd, routeMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return routeMetadata((await params).locale, { page: "home" });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={routeJsonLd(locale, { page: "home" })} />
      <HomeView locale={locale} />
    </>
  );
}
