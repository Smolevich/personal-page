import type { PageData } from "../../lib/types";
import { Heading } from "../shared";

export interface CredentialsProps {
  kicker?: string;
  title?: string;
}

const years = (start?: string, end?: string) => [start?.slice(0, 4), end?.slice(0, 4)].filter(Boolean).join("–");

// Education, licences and awards in plain JSON Resume fields: for many professions these
// matter as much as cases.
export function Credentials({ data, props }: { data: PageData; props: CredentialsProps }) {
  const rows = [
    ...(data.education ?? []).map((item) => ({
      title: [item.studyType, item.area].filter(Boolean).join(", ") || item.institution,
      sub: item.institution,
      when: years(item.startDate, item.endDate),
      url: item.url,
    })),
    ...(data.certificates ?? []).map((item) => ({ title: item.name, sub: item.issuer, when: item.date?.slice(0, 4), url: item.url })),
    ...(data.awards ?? []).map((item) => ({ title: item.title, sub: item.awarder, when: item.date?.slice(0, 4), url: undefined })),
  ];
  if (!rows.length) return null;
  return (
    <section id="credentials">
      <Heading kicker={props.kicker} title={props.title} />
      <ul className="creds">
        {rows.map((row) => (
          <li key={`${row.title}-${row.when}`}>
            <b>{row.url ? <a href={row.url}>{row.title}</a> : row.title}</b>
            {row.sub && <span>{row.sub}</span>}
            {row.when && <time>{row.when}</time>}
          </li>
        ))}
      </ul>
    </section>
  );
}
