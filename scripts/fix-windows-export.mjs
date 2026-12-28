// On Windows, Next writes prefetch files as __next.a/b.txt instead of __next.a.b.txt (path separator bug).
// Renames them to what the client asks for. Does nothing on other systems.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

if (process.platform === "win32") {
  const folders = [];
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (!statSync(path).isDirectory()) continue;
      if (name.startsWith("__next.")) folders.push([dir, path]);
      else visit(path);
    }
  };
  visit("out");
  for (const [parent, folder] of folders) {
    for (const file of walk(folder)) renameSync(file, join(parent, relative(parent, file).split(sep).join(".")));
    rmSync(folder, { recursive: true });
  }
}
