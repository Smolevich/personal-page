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
}

// A style is a tested combination of the four axes; data can still override any one of them.
export const STYLES: Record<StyleName, Look & { label: string }> = {
  blueprint: { label: "Чертёж", palette: "paper", figureStyle: "iso", hero: "machine", layout: "classic" },
  editorial: { label: "Редакция", palette: "editorial", figureStyle: "sketch", hero: "portrait", layout: "editorial" },
  console: { label: "Пульт", palette: "night", figureStyle: "flat", hero: "number", layout: "dashboard" },
  poster: { label: "Плакат", palette: "bold", figureStyle: "geometric", hero: "timeline", layout: "cards" },
};

export const STYLE_NAMES = Object.keys(STYLES) as StyleName[];

export function resolveLook(theme: Theme | undefined, chosen?: StyleName): Look {
  if (chosen) {
    const { label, ...look } = STYLES[chosen];
    return look;
  }
  const { label, ...base } = STYLES[theme?.style ?? "blueprint"];
  return {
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
  const families = [...PALETTE_FONTS[look.palette], ...(look.figureStyle === "sketch" ? ["Caveat:wght@500;700"] : [])];
  return `https://fonts.googleapis.com/css2?${families.map((family) => `family=${family}`).join("&")}&display=swap`;
}
