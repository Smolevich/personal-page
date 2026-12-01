import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { FigureBlock } from "./blocks/FigureBlock";
import { LookContext } from "./blocks/lookContext";
import { FIGURES, SECTIONS } from "./blocks/registry";
import { initials } from "./blocks/shared";
import { fontsHref, resolveLook, type Look } from "./lib/look";
import { describeSources, pageLang } from "./lib/sources";
import { ALL_STYLE_NAMES, ALL_STYLES, themeByName, themeCss } from "./lib/themes";
import type { BlockRef, PageData, Theme } from "./lib/types";
import "./figures/iso/iso.css";
import "./theme/tokens.css";
import "./theme/page.css";
import "./theme/looks.css";

const NAV: Record<string, [string, string]> = {
  cases: ["#cases", "Кейсы"],
  recommendations: ["#recs", "Рекомендации"],
  timeline: ["#path", "Путь"],
  stack: ["#stack", "Навыки"],
  credentials: ["#credentials", "Квалификация"],
  contact: ["#contact", "Контакты"],
};
const TOKEN_VAR: Record<string, string> = {
  accent: "--acc",
  accentSoft: "--acc-soft",
  bg: "--bg",
  ink: "--ink",
  fontDisplay: "--font-display",
  fontText: "--font-text",
};
// In the dashboard these sit in the sticky sidebar; everything else is the main column.
const SIDEBAR = new Set(["hero", "stats", "contact"]);
const STORAGE_KEY = "personal-page:style";

// Every palette pairs --acc with darker text and lighter fills; without these the accent only
// reached thin rules and the palette's own colour stayed on links, bold words and figures.
const accentFamily = (accent: string): Record<string, string> => {
  const mix = (share: number, base: string) => `color-mix(in srgb, ${accent} ${share}%, ${base})`;
  return {
    "--acc-ink": mix(85, "#000"),
    "--acc-soft": mix(14, "var(--bg)"),
    "--acc-top": mix(24, "var(--surface)"),
    "--acc-s0": mix(55, "var(--surface)"),
    "--acc-s1": mix(47, "var(--surface)"),
    "--acc-s2": mix(39, "var(--surface)"),
    "--acc-s3": mix(31, "var(--surface)"),
  };
};

export const tokenStyle = (theme?: Theme): CSSProperties => {
  const tokens = theme?.tokens ?? {};
  const explicit = Object.fromEntries(Object.entries(tokens).map(([key, value]) => [TOKEN_VAR[key], value]));
  return { ...(tokens.accent ? accentFamily(tokens.accent) : {}), ...explicit } as CSSProperties;
};

const isStyle = (value: unknown, allowed: string[]): value is string => allowed.includes(value as string);

// The prerendered HTML always shows the data's own look; a link (?style=) or a remembered
// choice is applied after hydration.
function useChosenStyle(theme?: Theme): [string | undefined, (style: string) => void] {
  const allowed = theme?.switcher ?? [];
  const [chosen, setChosen] = useState<string>();
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("style");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage blocked */
    }
    // A shared link may show any style; a remembered choice only one the page offers.
    const pick = isStyle(fromUrl, ALL_STYLE_NAMES) ? fromUrl : isStyle(saved, allowed) ? saved : undefined;
    if (pick) setChosen(pick);
  }, []);
  const choose = (style: string) => {
    setChosen(style);
    try {
      localStorage.setItem(STORAGE_KEY, style);
    } catch {
      /* storage blocked: lasts until reload */
    }
  };
  return [chosen, choose];
}

function useFonts(look: Look) {
  useEffect(() => {
    const href = fontsHref(look);
    if ([...document.querySelectorAll<HTMLLinkElement>("link[data-fonts]")].some((link) => link.href === href)) return;
    const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href });
    link.dataset.fonts = "";
    document.head.append(link);
  }, [look]);
}

function renderBlock(data: PageData, block: BlockRef, i: number): ReactNode {
  const Section = SECTIONS[block.type];
  if (Section) return <Section key={i} data={data} props={block.props ?? {}} />;
  if (FIGURES[block.type])
    return (
      <section key={i}>
        <FigureBlock block={block} fig={`Fig ${i + 1}`} />
      </section>
    );
  return null;
}

export function App({ data }: { data: PageData }) {
  const [chosen, choose] = useChosenStyle(data.x.theme);
  const look = resolveLook(data.x.theme, chosen, ALL_STYLES);
  const community = themeByName(look.themeName);
  const active = chosen ?? data.x.theme?.style ?? "blueprint";
  useFonts(look);
  const blocks = data.x.page.blocks.filter((block) => block.enabled !== false);
  const switcher = data.x.theme?.switcher ?? [];
  const nav = blocks.map((block) => NAV[block.type]).filter(Boolean);
  const heroFigure = data.x.hero?.figure;

  const body =
    look.layout === "dashboard" ? (
      <div className="dash">
        <aside className="dash-side">{blocks.filter((b) => SIDEBAR.has(b.type)).map((b, i) => renderBlock(data, b, i))}</aside>
        <div className="dash-main">
          {heroFigure && heroFigure.enabled !== false && blocks.some((b) => b.type === "hero") && (
            <div className="hero-fig">
              <FigureBlock block={heroFigure} fig="Fig 1" />
            </div>
          )}
          {blocks.filter((b) => !SIDEBAR.has(b.type)).map((b, i) => renderBlock(data, b, i + 10))}
        </div>
      </div>
    ) : (
      blocks.map((block, i) => renderBlock(data, block, i))
    );

  return (
    <LookContext.Provider value={look}>
      <div
        className="pp"
        data-skin={look.palette}
        data-figure={look.figureStyle}
        data-hero={look.hero}
        data-layout={look.layout}
        data-theme-name={look.themeName}
        style={tokenStyle(data.x.theme)}
      >
        {community && <style dangerouslySetInnerHTML={{ __html: themeCss(community) }} />}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="pp-rough">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="2.6" />
          </filter>
        </svg>
        <div className="wrap">
          <nav className="bar" aria-label="Навигация">
            <a className="mark" href="#top">
              <i>{initials(data.basics.name)}</i>
              {data.basics.name}
            </a>
            <div className="bar-right">
              {data.x.alternates?.length ? (
                <div className="alts-nav">
                  {data.x.alternates.map((alt) => (
                    <a key={alt.href} href={alt.href}>
                      {alt.label}
                    </a>
                  ))}
                </div>
              ) : null}
              <div className="nav">
                {nav.map(([href, label]) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
              </div>
              {switcher.length > 1 && (
                <div className="seg" role="group" aria-label="Стиль страницы">
                  {switcher.map((name) => (
                    <button key={name} type="button" aria-pressed={active === name} onClick={() => choose(name)}>
                      {ALL_STYLES[name]?.label ?? name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <main id="top">{body}</main>
          <footer className="foot">
            {data.x.sources?.length ? <>{describeSources(data.x.sources, pageLang([data.basics.label, data.basics.summary]))} </> : null}
            Сделано на <a href="https://github.com/Smolevich/personal-page">personal-page</a> — каркасе персональной страницы
            человека, из IT и не только.
          </footer>
        </div>
      </div>
    </LookContext.Provider>
  );
}
