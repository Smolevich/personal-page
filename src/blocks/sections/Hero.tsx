import { contactLinks } from "../../lib/contacts";
import type { PageData } from "../../lib/types";
import { FigureBlock } from "../FigureBlock";
import { assetUrl, initials, plain, Rich } from "../shared";

export interface HeroProps {
  showQuote?: boolean;
  showFigure?: boolean;
}

const firstSentence = (text: string) => plain(text).match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? plain(text);

export function Hero({ data, props }: { data: PageData; props: HeroProps }) {
  const { basics } = data;
  const hero = data.x.hero ?? {};
  const quote = props.showQuote !== false ? data.x.recommendations?.[0] : undefined;
  const links = contactLinks(data).slice(0, 2);

  return (
    <>
      <header className="hero">
        <div>
          <div className="who">
            {basics.image && <img className="avatar" src={assetUrl(basics.image)} alt="" width={76} height={76} />}
            {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
          </div>
          <h1>{basics.name}</h1>
          {basics.label && <p className="label">{basics.label}</p>}
        </div>
        <div>
          {(hero.value || basics.summary) && (
            <p className="value">
              <Rich text={hero.value ?? basics.summary ?? ""} />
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
      </header>
      {props.showFigure !== false && hero.figure && hero.figure.enabled !== false && (
        <div className="hero-fig">
          <FigureBlock block={hero.figure} fig="Fig 1" />
        </div>
      )}
    </>
  );
}
