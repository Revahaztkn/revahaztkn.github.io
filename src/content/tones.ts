import type { CSSProperties } from "react";
import type { ProjectKey, Route, ServiceKey } from "@/lib/routes";

/** A colour world: ground, a deep shade for details, and the text colour that reads on it. */
export type Tone = { bg: string; deep: string; fg: string };

const white = "#ffffff";
export const tones = {
  blue: { bg: "#0127f5", deep: "#0f1f8f", fg: white },
  pink: { bg: "#d20a58", deep: "#7d0a3a", fg: white },
  violet: { bg: "#6a0bcc", deep: "#3b0f86", fg: white },
  green: { bg: "#017c4d", deep: "#04402b", fg: white },
  orange: { bg: "#d03801", deep: "#741d00", fg: white },
  teal: { bg: "#017a92", deep: "#043b46", fg: white },
  red: { bg: "#b80220", deep: "#6b0517", fg: white },
  yellow: { bg: "#fdc202", deep: "#7a4b00", fg: "#14110a" },
} satisfies Record<string, Tone>;

export const serviceTones: Record<ServiceKey, Tone> = {
  ai: tones.violet,
  seo: tones.green,
  web: tones.blue,
  marketing: tones.pink,
  data: tones.orange,
  cloud: tones.teal,
};

export const projectTones: Record<ProjectKey, Tone> = {
  beauty: tones.pink,
  remote: tones.blue,
  research: tones.green,
  novatech: tones.orange,
  astrology: tones.violet,
  toolbox: tones.yellow,
  network: tones.teal,
  payment: tones.red,
};

export function routeTone(route: Route): Tone {
  switch (route.page) {
    case "service":
      return serviceTones[route.key];
    case "project":
      return projectTones[route.key];
    case "services":
      return tones.violet;
    case "projects":
      return tones.pink;
    case "about":
      return tones.orange;
    default:
      return tones.blue;
  }
}

/** Re-points the design tokens, so any component placed inside takes on the colour. */
export function toneStyle(tone: Tone): CSSProperties {
  const onLight = tone.fg !== white;
  return {
    "--bg": tone.bg,
    "--fg": tone.fg,
    "--muted": tone.fg,
    "--line": `color-mix(in srgb, ${tone.fg} 38%, ${tone.bg})`,
    "--panel": onLight ? white : tone.deep,
    "--raised": onLight ? white : tone.deep,
    "--accent": onLight ? tone.fg : "#ffd21f",
    "--accent-hover": onLight ? "#3a3222" : "#ffe36b",
    "--on-accent": onLight ? white : "#14110a",
    "--link": tone.fg,
    "--tone": tone.deep,
    background: tone.bg,
    color: tone.fg,
  } as CSSProperties;
}
