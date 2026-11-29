import { fontsHref, resolveLook } from "./look";
import { ALL_STYLES } from "./themes";
import { jsonLdScript } from "./geo";
import { pageDescription, pageTitle } from "./meta";
import { isIndexable } from "./privacy";
import type { PageData } from "./types";

export { pageDescription, pageTitle };

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Link previews (Telegram, LinkedIn) and search engines read only this, so it is in the static HTML.
export function headHtml(data: PageData, pageUrl?: string): string {
  const title = escapeHtml(pageTitle(data));
  const description = escapeHtml(pageDescription(data));
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<link rel="stylesheet" data-fonts href="${escapeHtml(fontsHref(resolveLook(data.x.theme, undefined, ALL_STYLES)))}" />`,
  ];
  if (isIndexable(data)) tags.push(jsonLdScript(data, pageUrl));
  else tags.push(`<meta name="robots" content="noindex, nofollow" />`);
  return tags.join("\n    ");
}
