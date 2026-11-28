import type { PageData, StackGroup } from "../../lib/types";
import { companyColors, Heading } from "../shared";

export interface StackProps {
  kicker?: string;
  title?: string;
}

const ICONS: Record<NonNullable<StackGroup["icon"]>, string> = {
  code: "M14 12 6 20l8 8M26 12l8 8-8 8M23 8l-6 24",
  flow: "M8 10h10v8H8zM22 22h10v8H22zM13 18v8h9M27 22v-8h-9",
  data: "M8 10c0-2.5 5.4-4 12-4s12 1.5 12 4-5.4 4-12 4-12-1.5-12-4zm0 0v20c0 2.5 5.4 4 12 4s12-1.5 12-4V10M8 20c0 2.5 5.4 4 12 4s12-1.5 12-4",
  infra: "M7 8h26v9H7zM7 23h26v9H7zM12 12.5h.1M12 27.5h.1",
};

export function Stack({ data, props }: { data: PageData; props: StackProps }) {
  const groups = data.x.stack ?? [];
  if (!groups.length) return null;
  const colors = companyColors(data);
  return (
    <section id="stack">
      <Heading kicker={props.kicker} title={props.title} />
      <div className="stack">
        {groups.map((group) => (
          <div key={group.group} className="tile">
            {group.icon && (
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ICONS[group.icon]} />
              </svg>
            )}
            <h4>{group.group}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item.name} className={item.key ? "key" : undefined}>
                  {item.name}
                  {item.at?.length ? (
                    <span className="dots" aria-label={item.at.join(", ")}>
                      {item.at.map((company) => (
                        <i key={company} style={{ background: colors.get(company) ?? "var(--muted)" }} />
                      ))}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {colors.size > 0 && (
        <div className="key-legend">
          {[...colors].map(([company, color]) => (
            <span key={company}>
              <i style={{ background: color }} />
              {company}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
