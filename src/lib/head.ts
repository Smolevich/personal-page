import { fontsHref, resolveLook } from "./look";
import { isIndexable } from "./privacy";
import type { PageData } from "./types";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

export function pageTitle(data: PageData): string {
  return [data.basics.name, data.basics.label].filter(Boolean).join(" — ");
}

export function pageDescription(data: PageData): string {
  return plain(data.x.hero?.value ?? data.basics.summary ?? data.basics.label ?? "").slice(0, 200);
}

// Link previews (Telegram, LinkedIn) and search engines read only this, so it is in the static HTML.
export function headHtml(data: PageData): string {
  const title = escapeHtml(pageTitle(data));
  const description = escapeHtml(pageDescription(data));
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<link rel="stylesheet" data-fonts href="${escapeHtml(fontsHref(resolveLook(data.x.theme)))}" />`,
  ];
  if (!isIndexable(data)) tags.push(`<meta name="robots" content="noindex, nofollow" />`);
  return tags.join("\n    ");
}
