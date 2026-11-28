import type { Case, PageData } from "../../lib/types";
import { FigureBlock } from "../FigureBlock";
import { Heading } from "../shared";

export interface CasesProps {
  kicker?: string;
  title?: string;
  only?: string[];
}

// Neutral on purpose: a team, patients, guests or a client all fit "who it was for".
const CUSTOMER_KIND = { internal: "внутри организации", external: "вне организации" };

export function CaseCard({ item, n }: { item: Case; n: number }) {
  const pills = [item.org, item.period].filter(Boolean) as string[];
  return (
    <article className="case" id={`case-${item.id}`}>
      <div className="case-head">
        <div>
          <div className="case-no">КЕЙС {String(n).padStart(2, "0")}</div>
          <h3>{item.title}</h3>
          <div className="customer">
            <i>для кого</i>
            {item.customer.name}
            <small>· {CUSTOMER_KIND[item.customer.kind]}</small>
          </div>
        </div>
        {pills.length > 0 && (
          <div className="meta">
            {pills.map((pill, i) => (
              <span key={pill} className={`pill${i === 0 ? " acc" : ""}`}>
                {pill}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="star">
        <div className="p">
          <h4>
            <i>!</i>Ситуация
          </h4>
          <p>{item.problem}</p>
        </div>
        <div className="d">
          <h4>
            <i>→</i>Решение
          </h4>
          <p>{item.decision}</p>
        </div>
        <div className="w">
          <h4>
            <i>?</i>Почему так
          </h4>
          <p>{item.why.argument}</p>
          {item.why.alternatives?.length ? (
            <ul className="alts" aria-label="Отвергнутые варианты">
              {item.why.alternatives.map((alt) => (
                <li key={alt.option}>
                  <b>{alt.option}</b> — {alt.rejected}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="r">
          <h4>
            <i>✓</i>Результат
          </h4>
          <p>{item.result}</p>
        </div>
      </div>
      {item.metrics?.length ? (
        <div className="numbers">
          {item.metrics.map((metric) => (
            <div key={metric.label} className="num">
              <b>{metric.value}</b>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      ) : null}
      {item.figure && item.figure.enabled !== false && (
        <div className="case-fig">
          <FigureBlock block={item.figure} fig={`Fig ${n + 1}`} />
        </div>
      )}
      {item.stack?.length ? (
        <div className="case-foot">
          {item.stack.map((tool) => (
            <span key={tool} className="pill">
              {tool}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function Cases({ data, props }: { data: PageData; props: CasesProps }) {
  const all = data.x.cases ?? [];
  const cases = props.only ? props.only.map((id) => all.find((item) => item.id === id)).filter((item): item is Case => !!item) : all;
  if (!cases.length) return null;
  return (
    <section id="cases">
      <Heading kicker={props.kicker} title={props.title} />
      {cases.map((item, i) => (
        <CaseCard key={item.id} item={item} n={i + 1} />
      ))}
    </section>
  );
}
