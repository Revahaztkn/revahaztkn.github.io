import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { allRoutes, href } from "@/lib/routes";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteUrl}${href(locale, route)}/`,
      alternates: {
        languages: { tr: `${siteUrl}${href("tr", route)}/`, en: `${siteUrl}${href("en", route)}/` },
      },
    })),
  );
}
