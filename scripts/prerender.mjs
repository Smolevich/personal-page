// Turns the client build into a page that arrives as finished HTML: search engines and
// link previews (Telegram, LinkedIn) read it without running any JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve(process.argv[2] ?? "dist");
const ssrEntry = pathToFileURL(resolve("dist-ssr/entry-server.js")).href;
const { render } = await import(ssrEntry);

const template = readFileSync(resolve(dist, "index.html"), "utf8");
const { html, head } = render();
if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
  throw new Error("dist/index.html lost its <!--app-html--> / <!--app-head--> markers");
}
writeFileSync(resolve(dist, "index.html"), template.replace("<!--app-head-->", head).replace("<!--app-html-->", html));
rmSync(resolve("dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${dist}/index.html (${html.length} chars of markup)`);
