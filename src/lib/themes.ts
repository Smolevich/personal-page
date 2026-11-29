import { STYLES, type FigureStyle, type HeroVariant, type Layout, type StyleDef } from "./look";
import type { ThemeName } from "./types";

// Shape of themes/<name>/theme.json; themes/theme.schema.json is the contract, checked in CI.
export interface ThemeFile {
  name: string;
  label: string;
  author: string;
  description?: string;
  base?: ThemeName;
  palette: { light: Record<string, string>; dark?: Record<string, string> };
  fonts: { display: string; text: string; mono?: string; google?: string[] };
  figureStyle?: FigureStyle;
  hero?: HeroVariant;
  layout?: Layout;
  credits: { what: string; license: string; source: string }[];
}

const files = import.meta.glob<ThemeFile>("/themes/*/theme.json", { eager: true, import: "default" });
// Each theme.css is scoped to [data-theme-name], so loading all of them changes nothing else.
import.meta.glob("/themes/*/theme.css", { eager: true });
const shots = import.meta.glob<string>("/themes/*/screenshot.png", { eager: true, query: "?url", import: "default" });

const folderOf = (path: string) => path.split("/")[2];

export const THEMES: ThemeFile[] = Object.entries(files)
  .filter(([path, theme]) => folderOf(path) === theme.name && !(theme.name in STYLES))
  .map(([, theme]) => theme)
  .sort((a, b) => a.name.localeCompare(b.name));

export const screenshotOf = (name: string): string | undefined => shots[`/themes/${name}/screenshot.png`];

export function toStyle(theme: ThemeFile): StyleDef {
  const { base = "paper" } = theme;
  const builtin = Object.values(STYLES).find((style) => style.palette === base)!;
  return {
    label: theme.label,
    palette: base,
    figureStyle: theme.figureStyle ?? builtin.figureStyle,
    hero: theme.hero ?? builtin.hero,
    layout: theme.layout ?? builtin.layout,
    themeName: theme.name,
    fonts: theme.fonts.google ?? [],
  };
}

export const ALL_STYLES: Record<string, StyleDef> = {
  ...STYLES,
  ...Object.fromEntries(THEMES.map((theme) => [theme.name, toStyle(theme)])),
};
export const ALL_STYLE_NAMES = Object.keys(ALL_STYLES);

const declarations = (tokens: Record<string, string>) =>
  Object.entries(tokens)
    .map(([key, value]) => `--${key}:${value};`)
    .join("");

// Values are safe to inline: the schema forbids < > { } ; and backslashes in them.
export function themeCss(theme: ThemeFile): string {
  const { light, dark } = theme.palette;
  const fonts = { "font-display": theme.fonts.display, "font-text": theme.fonts.text, ...(theme.fonts.mono ? { "font-mono": theme.fonts.mono } : {}) };
  // Specific enough to beat the base palette's own dark-mode block in tokens.css.
  const scope = `.pp[data-theme-name="${theme.name}"][data-skin]:not([data-mode="x"])`;
  const lightCss = `${scope}{color-scheme:light;${declarations(light)}${declarations(fonts)}}`;
  const darkTokens = dark ? `color-scheme:dark;${declarations(dark)}` : `color-scheme:light;${declarations(light)}`;
  return `${lightCss}@media (prefers-color-scheme: dark){${scope}:not([data-mode="light"]){${darkTokens}}}`;
}

export const themeByName = (name?: string) => THEMES.find((theme) => theme.name === name);
