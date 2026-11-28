import { contactLinks } from "../../lib/contacts";
import type { PageData } from "../../lib/types";
import { FigureBlock } from "../FigureBlock";
import { useLook } from "../lookContext";
import { assetUrl, companyColors, initials, plain, Rich } from "../shared";

export interface HeroProps {
  showQuote?: boolean;
  showFigure?: boolean;
}

const firstSentence = (text: string) => plain(text).match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? plain(text);
const yearOf = (date?: string) => (date ? Number(date.slice(0, 4)) : new Date().getFullYear());

function Intro({ data, avatar = true }: { data: PageData; avatar?: boolean }) {
  const { basics } = data;
  const eyebrow = data.x.hero?.eyebrow;
  return (
    <div className="intro">
      {(avatar && basics.image) || eyebrow ? (
        <div className="who">
          {avatar && basics.image && <img className="avatar" src={assetUrl(basics.image)} alt="" width={76} height={76} />}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        </div>
      ) : null}
      <h1>{basics.name}</h1>
      {basics.label && <p className="label">{basics.label}</p>}
    </div>
  );
}

function Pitch({ data, props }: { data: PageData; props: HeroProps }) {
  const value = data.x.hero?.value ?? data.basics.summary;
  const quote = props.showQuote !== false ? data.x.recommendations?.[0] : undefined;
  const links = contactLinks(data).slice(0, 2);
  return (
    <div className="pitch">
      {value && (
        <p className="value">
          <Rich text={value} />
        </p>
      )}
      {links.length > 0 && (
        <div className="cta">
          {links.map((link, i) => (
            <a key={link.href} className={`btn${i === 0 ? " primary" : ""}`} href={link.href} rel="noopener">
              {link.label}
            </a>
          ))}
        </div>
      )}
      {quote && (
        <div className="pull">
          <span className="initials" aria-hidden="true">
            {initials(quote.author)}
          </span>
          <div>
            <q>{firstSentence(quote.text)}</q>
            <small>
              {quote.author} · {quote.role}
              {quote.company ? `, ${quote.company}` : ""}
            </small>
          </div>
        </div>
      )}
    </div>
  );
}

function PathStrip({ data }: { data: PageData }) {
  const jobs = [...(data.work ?? [])].filter((job) => job.startDate).reverse();
  if (!jobs.length) return null;
  const colors = companyColors(data);
  const first = yearOf(jobs[0].startDate);
  const last = new Date().getFullYear() + 1;
  return (
    <ol className="path-strip" aria-label="Путь">
      {jobs.map((job) => (
        <li key={job.name + job.position} style={{ flexGrow: Math.max(1, yearOf(job.endDate) - yearOf(job.startDate) + 1), "--c": colors.get(job.name) } as React.CSSProperties}>
          <b>{job.name}</b>
          <span>
            {job.position} · {yearOf(job.startDate)}–{job.endDate ? yearOf(job.endDate) : "сейчас"}
          </span>
        </li>
      ))}
      <li className="path-axis" aria-hidden="true">
        <span>{first}</span>
        <span>{last - 1}</span>
      </li>
    </ol>
  );
}

export function Hero({ data, props }: { data: PageData; props: HeroProps }) {
  const look = useLook();
  const figure = data.x.hero?.figure;
  const big = data.x.hero?.facts?.[0];
  // The dashboard draws the hero figure in its main column, not in the narrow sidebar.
  const showFigure = look.hero === "machine" && look.layout !== "dashboard" && props.showFigure !== false && figure && figure.enabled !== false;

  if (look.hero === "portrait") {
    return (
      <header className="hero hero-portrait">
        {data.basics.image ? (
          <img className="portrait" src={assetUrl(data.basics.image)} alt={data.basics.name} width={320} height={320} />
        ) : (
          <span className="portrait portrait-empty" aria-hidden="true">
            {initials(data.basics.name)}
          </span>
        )}
        <div>
          <Intro data={data} avatar={false} />
          <Pitch data={data} props={props} />
        </div>
      </header>
    );
  }

  if (look.hero === "number" && big) {
    return (
      <header className="hero hero-number">
        <div>
          <Intro data={data} />
          <Pitch data={data} props={props} />
        </div>
        <div className="big-number">
          <b>{big.value}</b>
          <span>{big.label}</span>
        </div>
      </header>
    );
  }

  if (look.hero === "timeline") {
    return (
      <header className="hero hero-timeline">
        <div className="hero-row">
          <Intro data={data} />
          <Pitch data={data} props={props} />
        </div>
        <PathStrip data={data} />
      </header>
    );
  }

  return (
    <>
      <header className="hero">
        <Intro data={data} />
        <Pitch data={data} props={props} />
      </header>
      {showFigure && (
        <div className="hero-fig">
          <FigureBlock block={figure} fig="Fig 1" />
        </div>
      )}
    </>
  );
}
