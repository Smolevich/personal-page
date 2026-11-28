import type { PageData, Work } from "../../lib/types";
import { companyColors, Heading } from "../shared";

export interface TimelineProps {
  kicker?: string;
  title?: string;
  from?: number;
}

// Dates as fractional years: "2019-06" → 2019.42.
const yearOf = (date: string) => {
  const [year, month = "1"] = date.split("-");
  return Number(year) + (Number(month) - 1) / 12;
};

const span = (job: Work) => `${job.startDate?.slice(0, 4) ?? ""}–${job.endDate ? job.endDate.slice(0, 4) : "сейчас"}`;

export function Timeline({ data, props }: { data: PageData; props: TimelineProps }) {
  const jobs = data.work ?? [];
  if (!jobs.length) return null;
  const colors = companyColors(data);
  const dated = jobs.filter((job) => job.startDate);
  const now = new Date().getFullYear() + 1;
  const first = props.from ?? Math.floor(Math.min(...dated.map((job) => yearOf(job.startDate!))));
  const total = now - first;
  const years = Array.from({ length: total + 1 }, (_, i) => first + i);
  const every = total > 12 ? 2 : 1;

  return (
    <section id="path">
      <Heading kicker={props.kicker} title={props.title} />
      <div className="gantt">
        {dated.length === jobs.length && (
          <div className="g-chart" style={{ "--step": `${100 / total}%` } as React.CSSProperties}>
            <div className="g-axis">
              <span />
              <div className="g-years" aria-hidden="true">
                {years
                  .filter((_, i) => i % every === 0)
                  .map((year) => (
                    <span key={year} style={{ left: `${((year - first) / total) * 100}%` }}>
                      {year}
                    </span>
                  ))}
              </div>
            </div>
            {jobs.map((job) => {
              const start = Math.max(first, yearOf(job.startDate!));
              // An ongoing job runs to the axis end, so the prerender and the browser agree on its width.
              const end = job.endDate ? yearOf(job.endDate) + 1 / 12 : now;
              return (
                <div key={job.name + job.position} className="g-row">
                  <div>
                    <b>{job.name}</b>
                    <small>{job.position}</small>
                  </div>
                  <div className="g-track">
                    <div
                      className="g-bar"
                      title={span(job)}
                      style={{ left: `${((start - first) / total) * 100}%`, width: `${((end - start) / total) * 100}%`, background: colors.get(job.name) }}
                    >
                      {span(job)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <ul className="vt" style={dated.length === jobs.length ? undefined : { display: "block" }}>
          {jobs.map((job) => (
            <li key={job.name + job.position}>
              <span className="yr">{job.startDate ? span(job) : ""}</span>
              <span className="band" style={{ background: colors.get(job.name) }} />
              <div>
                <h4>
                  {job.name} <span>· {job.position}</span>
                </h4>
                {job.summary && <p>{job.summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
