// Tras `next build`: las páginas bajo /es salen con lang="en" porque comparten el layout raíz.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export function spanishHtml(html) {
  if (!html.includes('<html lang="en"')) throw new Error('no se encontró <html lang="en">');
  return html.replace('<html lang="en"', '<html lang="es"');
}

function htmlFiles(path) {
  if (!statSync(path).isDirectory()) return path.endsWith(".html") ? [path] : [];
  return readdirSync(path).flatMap((name) => htmlFiles(join(path, name)));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const files = ["out/es.html", "out/es"].filter((p) => existsSync(p)).flatMap(htmlFiles);
  if (!files.length) throw new Error("no hay páginas en español en out/");
  for (const file of files) writeFileSync(file, spanishHtml(readFileSync(file, "utf8")));
  console.log(`lang="es" en ${files.length} páginas`);
}
