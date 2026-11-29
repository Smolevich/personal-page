import { pageDescription, pageTitle, plain } from "./meta";
import { isIndexable } from "./privacy";
import type { PageData } from "./types";

// Everything here reads the already privacy-cleaned PageData, so a contact, employer or date
// the owner hid is not in it to begin with. What this module adds is two more rules: a page
// that asks search engines to stay away gets no machine-readable copy, and a block switched
// off on the page does not come back through the markdown.

const shown = (data: PageData, type: string) =>
  data.x.page.blocks.some((block) => block.type === type && block.enabled !== false);

// SITE_URL (e.g. https://you.github.io) plus the build's base path; without it links stay relative.
export function absoluteUrl(site: string | undefined, base: string, path = ""): string {
  const tail = `${base.replace(/\/?$/, "/")}${path}`;
  return site ? `${site.replace(/\/$/, "")}${tail}` : tail;
}

export function personJsonLd(data: PageData, pageUrl: string | undefined): object {
  const { basics } = data;
  const sameAs = basics.profiles?.map((profile) => profile.url) ?? [];
  const keyTools = data.x.stack?.flatMap((group) => group.items.filter((item) => item.key).map((item) => item.name)) ?? [];
  const person = compact({
    "@type": "Person",
    name: basics.name,
    jobTitle: basics.label,
    description: plain(basics.summary ?? "") || undefined,
    email: basics.email,
    telephone: basics.phone,
    url: basics.url,
    sameAs: sameAs.length ? sameAs : undefined,
    address: basics.location?.city
      ? compact({ "@type": "PostalAddress", addressLocality: basics.location.city, addressCountry: basics.location.countryCode })
      : undefined,
    knowsAbout: keyTools.length ? keyTools : undefined,
  });
  return compact({ "@context": "https://schema.org", "@type": "ProfilePage", name: pageTitle(data), description: pageDescription(data), url: pageUrl, mainEntity: person });
}

function compact<T extends Record<string, unknown>>(value: T): T {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined && v !== "")) as T;
}

// "<" is escaped so a value like "</script>" cannot close the tag it sits in.
export function jsonLdScript(data: PageData, pageUrl: string | undefined): string {
  const json = JSON.stringify(personJsonLd(data, pageUrl)).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export function markdownCopy(data: PageData): string {
  const { basics } = data;
  const out: string[] = [`# ${basics.name}`];
  if (basics.label) out.push(`**${basics.label}**`);
  if (basics.summary) out.push(plain(basics.summary));
  const where = [basics.location?.city, basics.location?.countryCode].filter(Boolean).join(", ");
  if (where) out.push(`Location: ${where}`);

  const facts = shown(data, "hero") ? data.x.hero?.facts : undefined;
  if (facts?.length) out.push(`## Key facts\n\n${facts.map((f) => `- ${plain(f.value)} — ${f.label}`).join("\n")}`);

  if (shown(data, "timeline") && data.work?.length) {
    const jobs = data.work.map((job) => {
      const dates = job.startDate ? ` (${job.startDate} – ${job.endDate ?? "present"})` : "";
      return `- ${job.position}, ${job.name}${dates}${job.summary ? `: ${plain(job.summary)}` : ""}`;
    });
    out.push(`## Work\n\n${jobs.join("\n")}`);
  }

  if (shown(data, "cases") && data.x.cases?.length) {
    const cases = data.x.cases.map((item) =>
      [
        `### ${item.title}`,
        `- Situation: ${plain(item.problem)}`,
        `- Decision: ${plain(item.decision)}`,
        `- Why: ${plain(item.why.argument)}`,
        `- Result: ${plain(item.result)}`,
      ].join("\n"),
    );
    out.push(`## Cases\n\n${cases.join("\n\n")}`);
  }

  if (shown(data, "stack") && data.x.stack?.length) {
    const groups = data.x.stack.map((group) => `- ${group.group}: ${group.items.map((item) => item.name).join(", ")}`);
    out.push(`## Stack\n\n${groups.join("\n")}`);
  }

  if (shown(data, "recommendations") && data.x.recommendations?.length) {
    const quotes = data.x.recommendations.map((item) => `> ${plain(item.text)}\n>\n> — ${item.author}, ${item.role}`);
    out.push(`## Recommendations\n\n${quotes.join("\n\n")}`);
  }

  const contacts = [
    basics.email && `- Email: ${basics.email}`,
    basics.phone && `- Phone: ${basics.phone}`,
    basics.url && `- Website: ${basics.url}`,
    ...(basics.profiles ?? []).map((p) => `- ${p.network}: ${p.url}`),
  ].filter(Boolean);
  if (contacts.length) out.push(`## Contacts\n\n${contacts.join("\n")}`);

  return `${out.join("\n\n")}\n`;
}

// Format: https://llmstxt.org — H1, a blockquote summary, then sections of links.
export function llmsTxt(data: PageData, pageUrl: string, markdownUrl: string): string {
  const lines = [`# ${data.basics.name}`, "", `> ${pageDescription(data) || pageTitle(data)}`, "", "## Page", "", `- [Profile page](${pageUrl}): the full page`, `- [Markdown copy](${markdownUrl}): the same content as plain text`];
  const profiles = data.basics.profiles ?? [];
  if (profiles.length) lines.push("", "## Profiles", "", ...profiles.map((p) => `- [${p.network}](${p.url})`));
  return `${lines.join("\n")}\n`;
}

// Files to write next to index.html; empty for a page that asks not to be indexed.
export function geoFiles(data: PageData, site: string | undefined, base: string): Record<string, string> {
  if (!isIndexable(data)) return {};
  return {
    "llms.txt": llmsTxt(data, absoluteUrl(site, base), absoluteUrl(site, base, "index.md")),
    "index.md": markdownCopy(data),
  };
}
