import { useEffect, useState, type CSSProperties } from "react";
import { FigureBlock } from "./blocks/FigureBlock";
import { FIGURES, SECTIONS } from "./blocks/registry";
import { initials } from "./blocks/shared";
import type { PageData, Theme, ThemeName } from "./lib/types";
import "./figures/iso/iso.css";
import "./theme/tokens.css";
import "./theme/page.css";

const THEME_LABEL: Record<ThemeName, string> = { paper: "Бумага", night: "Ночь", bold: "Акцент" };
const NAV: Record<string, [string, string]> = {
  cases: ["#cases", "Кейсы"],
  recommendations: ["#recs", "Рекомендации"],
  timeline: ["#path", "Путь"],
  stack: ["#stack", "Стек"],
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
const STORAGE_KEY = "personal-page:skin";

export const tokenStyle = (theme?: Theme): CSSProperties =>
  Object.fromEntries(Object.entries(theme?.tokens ?? {}).map(([key, value]) => [TOKEN_VAR[key], value])) as CSSProperties;

function useSkin(theme?: Theme): [ThemeName, (skin: ThemeName) => void] {
  const initial = theme?.name ?? "paper";
  const [skin, setSkin] = useState<ThemeName>(initial);
  // The remembered choice is applied after hydration: the prerendered HTML always shows the data's theme.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeName | null;
      if (saved && theme?.switcher?.includes(saved)) setSkin(saved);
    } catch {
      /* storage blocked: keep the data's theme */
    }
  }, [theme]);
  const choose = (next: ThemeName) => {
    setSkin(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked: the choice lasts until reload */
    }
  };
  return [skin, choose];
}

export function App({ data }: { data: PageData }) {
  const [skin, setSkin] = useSkin(data.x.theme);
  const blocks = data.x.page.blocks.filter((block) => block.enabled !== false);
  const switcher = data.x.theme?.switcher ?? [];
  const nav = blocks.map((block) => NAV[block.type]).filter(Boolean);

  return (
    <div className="pp" data-skin={skin} style={tokenStyle(data.x.theme)}>
      <div className="wrap">
        <nav className="bar" aria-label="Навигация">
          <a className="mark" href="#top">
            <i>{initials(data.basics.name)}</i>
            {data.basics.name}
          </a>
          <div className="bar-right">
            <div className="nav">
              {nav.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </div>
            {switcher.length > 1 && (
              <div className="seg" role="group" aria-label="Тема страницы">
                {switcher.map((name) => (
                  <button key={name} type="button" aria-pressed={skin === name} onClick={() => setSkin(name)}>
                    {THEME_LABEL[name]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
        <main id="top">
          {blocks.map((block, i) => {
            const Section = SECTIONS[block.type];
            if (Section) return <Section key={i} data={data} props={block.props ?? {}} />;
            if (FIGURES[block.type])
              return (
                <section key={i}>
                  <FigureBlock block={block} fig={`Fig ${i + 1}`} />
                </section>
              );
            return null;
          })}
        </main>
        <footer className="foot">
          {data.x.sources?.length ? <>Откуда факты: {data.x.sources.join(", ")}. </> : null}
          Сделано на шаблоне <a href="https://github.com/Smolevich/personal-page">personal-page</a>.
        </footer>
      </div>
    </div>
  );
}
