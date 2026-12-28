import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { routeTone } from "@/content/tones";
import { getDictionary } from "@/content/ui";
import { isLocale, locales } from "@/lib/i18n";
import { allRoutes, routeId } from "@/lib/routes";
import { routeText } from "@/lib/seo";
import { siteName } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => allRoutes().map((route) => ({ locale, key: `${routeId(route)}.png` })));
}

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Share image for one page, generated at build time. */
export async function GET(_: Request, { params }: { params: Promise<{ locale: string; key: string }> }) {
  const { locale, key } = await params;
  const route = allRoutes().find((r) => `${routeId(r)}.png` === key);
  if (!route || !isLocale(locale)) return new Response(null, { status: 404 });

  const t = getDictionary(locale);
  const tone = routeTone(route);
  const title = route.page === "home" ? t.slogan : routeText(locale, route).title;
  const [medium, mediumExt, semibold, semiboldExt] = await Promise.all([
    font("archivo-latin-500-normal.woff"),
    font("archivo-latin-ext-500-normal.woff"),
    font("archivo-latin-600-normal.woff"),
    font("archivo-latin-ext-600-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: tone.bg,
          color: tone.fg,
          fontFamily: "Archivo, ArchivoExt",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>{siteName}</div>
        <div style={{ display: "flex", fontSize: title.length > 42 ? 72 : 88, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 500, color: tone.fg }}>
          <div style={{ width: 56, height: 6, background: tone.fg, marginRight: 24 }} />
          {route.page === "home" ? t.meta.home.title : t.slogan}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Archivo", data: medium, weight: 500 },
        { name: "ArchivoExt", data: mediumExt, weight: 500 },
        { name: "Archivo", data: semibold, weight: 600 },
        { name: "ArchivoExt", data: semiboldExt, weight: 600 },
      ],
    },
  );
}
