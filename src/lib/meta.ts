import type { PageData } from "./types";

// Split from head.ts so geo.ts and head.ts can both use it without importing each other.
export const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

export function pageTitle(data: PageData): string {
  return [data.basics.name, data.basics.label].filter(Boolean).join(" — ");
}

export function pageDescription(data: PageData): string {
  return plain(data.x.hero?.value ?? data.basics.summary ?? data.basics.label ?? "").slice(0, 200);
}
