import { readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Cover images are optional. Put "<name>.webp|png|jpg" in public/covers and rebuild;
 * until a file exists the drawn version is shown.
 */
const files = readdirSync(join(process.cwd(), "public", "covers"));

export function coverFor(name: string): string | null {
  const file = files.find((f) => /\.(webp|png|jpe?g|avif)$/i.test(f) && f.replace(/\.[^.]+$/, "") === name);
  return file ? `/covers/${file}` : null;
}
