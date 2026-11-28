import type { PageData, Recommendation } from "../../lib/types";
import { Heading, initials, Rich } from "../shared";

export interface RecommendationsProps {
  kicker?: string;
  title?: string;
}

const RELATION = { manager: "руководитель", peer: "коллега", report: "из команды", client: "клиент" };

const byline = (rec: Recommendation) => [rec.role, rec.company].filter(Boolean).join(", ") + ` · ${RELATION[rec.relation]}${rec.period ? `, ${rec.period}` : ""}`;

export function Recommendations({ data, props }: { data: PageData; props: RecommendationsProps }) {
  const [first, ...rest] = data.x.recommendations ?? [];
  if (!first) return null;
  return (
    <section id="recs">
      <Heading kicker={props.kicker} title={props.title} />
      <figure className="quote">
        <blockquote>
          <Rich text={first.text} />
        </blockquote>
        <cite>
          <span className="initials" aria-hidden="true">
            {initials(first.author)}
          </span>
          <span>
            <b>{first.author}</b>
            <span>{byline(first)}</span>
          </span>
        </cite>
        {first.fictional && <span className="made-up">Персонаж выдуман: это демо шаблона</span>}
      </figure>
      {rest.length > 0 && (
        <div className="recs">
          {rest.map((rec) => (
            <figure key={rec.author} className="rec">
              <p>
                <Rich text={rec.text} />
              </p>
              <cite>
                <span className="initials" aria-hidden="true">
                  {initials(rec.author)}
                </span>
                <span>
                  <b>{rec.author}</b>
                  <span>{byline(rec)}</span>
                </span>
              </cite>
              {rec.fictional && <span className="made-up">Персонаж выдуман: это демо шаблона</span>}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
