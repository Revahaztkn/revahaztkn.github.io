import { isLocale, type Locale, type Localized } from "./i18n";

export type SectionKey = "services" | "projects" | "about" | "contact";

export const sectionSlugs: Record<SectionKey, Localized> = {
  services: { tr: "hizmetler", en: "services" },
  projects: { tr: "projeler", en: "projects" },
  about: { tr: "hakkimda", en: "about" },
  contact: { tr: "iletisim", en: "contact" },
};

export const serviceSlugs = {
  ai: { tr: "yapay-zeka-cozumleri", en: "ai-solutions" },
  seo: { tr: "seo-ve-sosyal-medya", en: "seo-social-media" },
  web: { tr: "web-ve-mobil-gelistirme", en: "web-mobile-development" },
  marketing: { tr: "dijital-pazarlama", en: "digital-marketing" },
  data: { tr: "veri-analitigi-ve-is-zekasi", en: "data-analytics-bi" },
  cloud: { tr: "bulut-ve-devops", en: "cloud-devops" },
} satisfies Record<string, Localized>;

export const projectSlugs = {
  beauty: { tr: "guzellik-merkezi-whatsapp-asistani", en: "beauty-center-whatsapp-assistant" },
  remote: { tr: "uzak-masaustu", en: "remote-desktop" },
  research: { tr: "musteri-arastirma-otomasyonu", en: "client-research-automation" },
  novatech: { tr: "novatech-destek-chatbotu", en: "novatech-support-chatbot" },
  astrology: { tr: "astroloji-analiz-motoru", en: "astrology-analysis-engine" },
  toolbox: { tr: "it-toolbox", en: "it-toolbox" },
  network: { tr: "ag-guvenligi-analizi", en: "network-security-analysis" },
  payment: { tr: "guvenli-odeme-formu", en: "secure-payment-form" },
} satisfies Record<string, Localized>;

export type ServiceKey = keyof typeof serviceSlugs;
export type ProjectKey = keyof typeof projectSlugs;

export const serviceKeys = Object.keys(serviceSlugs) as ServiceKey[];
export const projectKeys = Object.keys(projectSlugs) as ProjectKey[];
export const sectionKeys = Object.keys(sectionSlugs) as SectionKey[];

export type Route =
  | { page: "home" }
  | { page: SectionKey }
  | { page: "service"; key: ServiceKey }
  | { page: "project"; key: ProjectKey };

/** Builds the public URL path of a route in the given language. */
export function href(locale: Locale, route: Route): string {
  switch (route.page) {
    case "home":
      return `/${locale}`;
    case "service":
      return `/${locale}/${sectionSlugs.services[locale]}/${serviceSlugs[route.key][locale]}`;
    case "project":
      return `/${locale}/${sectionSlugs.projects[locale]}/${projectSlugs[route.key][locale]}`;
    default:
      return `/${locale}/${sectionSlugs[route.page][locale]}`;
  }
}

/** Resolves localized URL segments to a route, or null when nothing matches. */
export function resolveRoute(locale: Locale, section?: string, slug?: string): Route | null {
  if (!section) return { page: "home" };
  const page = sectionKeys.find((key) => sectionSlugs[key][locale] === section);
  if (!page) return null;
  if (!slug) return { page };
  if (page === "services") {
    const key = serviceKeys.find((k) => serviceSlugs[k][locale] === slug);
    return key ? { page: "service", key } : null;
  }
  if (page === "projects") {
    const key = projectKeys.find((k) => projectSlugs[k][locale] === slug);
    return key ? { page: "project", key } : null;
  }
  return null;
}

/** The same page in the other language; falls back to that language's home page. */
export function translatePath(pathname: string, target: Locale): string {
  const [locale, section, slug] = pathname.split("/").filter(Boolean);
  if (!locale || !isLocale(locale)) return `/${target}`;
  return href(target, resolveRoute(locale, section, slug) ?? { page: "home" });
}

export function allRoutes(): Route[] {
  return [
    { page: "home" },
    ...sectionKeys.map((page) => ({ page })),
    ...serviceKeys.map((key) => ({ page: "service" as const, key })),
    ...projectKeys.map((key) => ({ page: "project" as const, key })),
  ];
}

/** Stable identifier used for Open Graph image URLs. */
export const routeId = (route: Route) => ("key" in route ? `${route.page}-${route.key}` : route.page);
