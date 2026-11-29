import type { Theme, ThemeName } from "./types";

export type StyleName = "blueprint" | "editorial" | "console" | "poster";
export type FigureStyle = "iso" | "flat" | "sketch" | "geometric";
export type HeroVariant = "machine" | "portrait" | "number" | "timeline";
export type Layout = "classic" | "editorial" | "dashboard" | "cards";

export interface Look {
  palette: ThemeName;
  figureStyle: FigureStyle;
  hero: HeroVariant;
  layout: Layout;
  // Set only for a theme from themes/<name>/: it repaints its base palette and brings its own fonts.
  themeName?: string;
  fonts?: string[];
}

export type StyleDef = Look & { label: string };

// A style is a tested combination of the four axes; data can still override any one of them.
export const STYLES: Record<StyleName, StyleDef> = {
  blueprint: { label: "Чертёж", palette: "paper", figureStyle: "iso", hero: "machine", layout: "classic" },
  editorial: { label: "Редакция", palette: "editorial", figureStyle: "sketch", hero: "portrait", layout: "editorial" },
  console: { label: "Пульт", palette: "night", figureStyle: "flat", hero: "number", layout: "dashboard" },
  poster: { label: "Плакат", palette: "bold", figureStyle: "geometric", hero: "timeline", layout: "cards" },
};

export const STYLE_NAMES = Object.keys(STYLES) as StyleName[];

// styles is passed in by code that can see themes/ (see themes.ts); the build-time validator cannot.
export function resolveLook(theme: Theme | undefined, chosen?: string, styles: Record<string, StyleDef> = STYLES): Look {
  if (chosen && styles[chosen]) {
    const { label, ...look } = styles[chosen];
    return look;
  }
  const { label, ...base } = styles[theme?.style ?? "blueprint"] ?? STYLES.blueprint;
  return {
    ...base,
    palette: theme?.name ?? base.palette,
    figureStyle: theme?.figureStyle ?? base.figureStyle,
    hero: theme?.hero ?? base.hero,
    layout: theme?.layout ?? base.layout,
  };
}

const PALETTE_FONTS: Record<ThemeName, string[]> = {
  paper: ["Golos+Text:wght@400;500;600;700", "JetBrains+Mono:wght@500;600", "Unbounded:wght@500;600;700"],
  night: ["Golos+Text:wght@400;500;600;700", "JetBrains+Mono:wght@500;600;700"],
  editorial: ["Literata:opsz,wght@7..72,400;7..72,600", "Playfair+Display:wght@600;700", "JetBrains+Mono:wght@500"],
  bold: ["Golos+Text:wght@400;500;600;700", "JetBrains+Mono:wght@500;600", "Dela+Gothic+One"],
};

// Only the active look's fonts are requested, so a style nobody uses costs nothing.
export function fontsHref(look: Look): string {
  const families = [...(look.fonts ?? PALETTE_FONTS[look.palette]), ...(look.figureStyle === "sketch" ? ["Caveat:wght@500;700"] : [])];
  return `https://fonts.googleapis.com/css2?${families.map((family) => `family=${family}`).join("&")}&display=swap`;
}
