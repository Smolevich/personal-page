import type { PageData } from "./types";

export interface ContactLink {
  label: string;
  href: string;
}

// Reads data that already went through privacy.ts: whatever is left is allowed on the page.
export function contactLinks(data: PageData): ContactLink[] {
  const links: ContactLink[] = [];
  for (const profile of data.basics.profiles ?? []) {
    const network = profile.network.toLowerCase();
    if (network === "telegram") links.push({ label: "Написать в Telegram", href: profile.url });
    else if (network === "linkedin") links.push({ label: "LinkedIn", href: profile.url });
  }
  if (data.basics.email) links.push({ label: data.basics.email, href: `mailto:${data.basics.email}` });
  if (data.basics.phone) links.push({ label: data.basics.phone, href: `tel:${data.basics.phone.replace(/[^\d+]/g, "")}` });
  for (const profile of data.basics.profiles ?? []) {
    if (!["telegram", "linkedin"].includes(profile.network.toLowerCase())) links.push({ label: profile.network, href: profile.url });
  }
  return links;
}
