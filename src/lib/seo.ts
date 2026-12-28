import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { getDictionary } from "@/content/ui";
import { otherLocale, type Locale } from "./i18n";
import { href, routeId, type Route } from "./routes";
import { contact, siteName, siteUrl } from "./site";

const ogLocale: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };

export function routeText(locale: Locale, route: Route): { title: string; description: string } {
  switch (route.page) {
    case "service": {
      const service = services[route.key].content[locale];
      return { title: service.name, description: service.summary };
    }
    case "project": {
      const project = projects[route.key].content[locale];
      return { title: project.name, description: project.summary };
    }
    default:
      return getDictionary(locale).meta[route.page];
  }
}

export function routeMetadata(locale: Locale, route: Route): Metadata {
  const { title, description } = routeText(locale, route);
  const url = href(locale, route);
  const image = { url: `/og/${locale}/${routeId(route)}.png`, width: 1200, height: 630, alt: title };
  const fullTitle = `${title} | Revaha Öztekin`;
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: { tr: href("tr", route), en: href("en", route), "x-default": href("tr", route) },
    },
    openGraph: {
      type: "website",
      siteName,
      title: fullTitle,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: ogLocale[otherLocale(locale)],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

const personId = `${siteUrl}/#person`;

/** Structured data for a page; only states facts that are visible on the site. */
export function routeJsonLd(locale: Locale, route: Route): object {
  const t = getDictionary(locale);
  const absolute = (target: Route) => `${siteUrl}${href(locale, target)}/`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Revaha Öztekin",
    jobTitle: locale === "tr" ? "AI Otomasyon ve Chatbot Geliştirici" : "AI Automation and Chatbot Developer",
    url: absolute({ page: "home" }),
    email: contact.email,
    sameAs: [contact.linkedin, contact.github],
    knowsLanguage: ["tr", "en"],
  };

  if (route.page === "home") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        person,
        {
          "@type": "WebSite",
          name: siteName,
          description: t.slogan,
          url: absolute({ page: "home" }),
          inLanguage: locale,
          publisher: { "@id": personId },
        },
      ],
    };
  }
  if (route.page === "about") {
    return { "@context": "https://schema.org", "@type": "ProfilePage", inLanguage: locale, mainEntity: person };
  }

  const { title, description } = routeText(locale, route);
  const parent: Route | null =
    route.page === "service" ? { page: "services" } : route.page === "project" ? { page: "projects" } : null;
  const trail: Route[] = [{ page: "home" }, ...(parent ? [parent] : []), route];
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name:
        item.page === "service" || item.page === "project" ? routeText(locale, item).title : t.nav[item.page],
      item: absolute(item),
    })),
  };
  const main =
    route.page === "service"
      ? { "@type": "Service", provider: { "@type": "Person", "@id": personId, name: "Revaha Öztekin" } }
      : route.page === "project"
        ? { "@type": "CreativeWork", creator: { "@type": "Person", "@id": personId, name: "Revaha Öztekin" } }
        : { "@type": route.page === "contact" ? "ContactPage" : "CollectionPage" };
  return {
    "@context": "https://schema.org",
    "@graph": [{ ...main, name: title, description, url: absolute(route), inLanguage: locale }, breadcrumb],
  };
}
