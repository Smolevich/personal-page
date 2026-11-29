// Turns the client build into a page that arrives as finished HTML: search engines and
// link previews (Telegram, LinkedIn) read it without running any JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve(process.argv[2] ?? "dist");
const ssrEntry = pathToFileURL(resolve("dist-ssr/entry-server.js")).href;
const { render } = await import(ssrEntry);

const template = readFileSync(resolve(dist, "index.html"), "utf8");
// SITE_URL is the origin only; the base path is the one the build was made for.
const { html, head, files } = render(process.env.SITE_URL, process.env.BASE_PATH ?? "/personal-page/");
if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
  throw new Error("dist/index.html lost its <!--app-html--> / <!--app-head--> markers");
}
writeFileSync(resolve(dist, "index.html"), template.replace("<!--app-head-->", head).replace("<!--app-html-->", html));
rmSync(resolve("dist-ssr"), { recursive: true, force: true });
for (const [name, text] of Object.entries(files)) writeFileSync(resolve(dist, name), text);
console.log(`prerendered ${dist}/index.html (${html.length} chars of markup${Object.keys(files).length ? `, ${Object.keys(files).join(", ")}` : ""})`);
