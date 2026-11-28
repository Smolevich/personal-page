import type { PageData } from "./types";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function headHtml(data: PageData): string {
  const title = [data.basics.name, data.basics.label].filter(Boolean).join(" — ");
  return `<title>${escapeHtml(title)}</title>`;
}
