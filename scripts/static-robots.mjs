import { readFileSync, writeFileSync } from "node:fs";

if (process.env.CONTEXT && process.env.CONTEXT !== "production") {
  // This page is a static asset and does not use the Next.js root layout.
  const page = "out/webtools/routing-tree-editor.html";
  const html = readFileSync(page, "utf8");
  if (!html.includes("<head>")) throw new Error(`Missing <head> in ${page}`);
  writeFileSync(page, html.replace("<head>", '<head>\n  <meta name="robots" content="noindex, nofollow">'));
}
