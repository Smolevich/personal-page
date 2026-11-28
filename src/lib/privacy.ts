import type { ContactKind, PageData, Profile } from "./types";

// Runs before anything is rendered or bundled: what it drops never reaches the HTML or the JS.

// Default deny: every channel — email, phone, website and each profile network — needs its own flag.
export const contactAllowed = (data: PageData, kind: ContactKind) => data.x.privacy?.contacts?.[kind.toLowerCase()] === true;

const keepProfile = (data: PageData, profile: Profile) => contactAllowed(data, profile.network);

export function isIndexable(data: PageData): boolean {
  return data.x.privacy?.noindex === false;
}

export function applyPrivacy(input: PageData): PageData {
  const data: PageData = structuredClone(input);
  const showEmployers = data.x.privacy?.showEmployers !== false;
  const showDates = data.x.privacy?.showDates !== false;

  if (!contactAllowed(data, "email")) delete data.basics.email;
  if (!contactAllowed(data, "phone")) delete data.basics.phone;
  if (!contactAllowed(data, "website")) delete data.basics.url;
  data.basics.profiles = data.basics.profiles?.filter((profile) => keepProfile(data, profile));

  // A private recommendation was agreed to for a page behind a link, not for search engines.
  data.x.recommendations = data.x.recommendations?.filter(
    (item) => item.consent.given && (item.consent.scope !== "private" || !isIndexable(data)),
  );

  if (!showEmployers) {
    // Renamed rather than dropped, so the stack's company dots still match the timeline.
    const alias = new Map(data.work?.map((job, i) => [job.name, `Компания ${i + 1}`]));
    data.work = data.work?.map((job) => ({ ...job, name: alias.get(job.name)! }));
    data.x.cases = data.x.cases?.map(({ org, ...rest }) => rest);
    data.x.recommendations = data.x.recommendations?.map(({ company, ...rest }) => rest);
    data.x.stack = data.x.stack?.map((group) => ({
      ...group,
      items: group.items.map((item) => ({ ...item, at: item.at?.map((name) => alias.get(name) ?? name) })),
    }));
  }

  if (!showDates) {
    data.work = data.work?.map(({ startDate, endDate, ...rest }) => rest);
    data.x.cases = data.x.cases?.map(({ period, ...rest }) => rest);
    data.x.recommendations = data.x.recommendations?.map(({ period, ...rest }) => rest);
  }

  return data;
}
