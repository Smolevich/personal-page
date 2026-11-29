// Mirrors schema/data.schema.json; the schema is the contract, these types follow it.

export interface Profile {
  network: string;
  username?: string;
  url: string;
}

export interface Basics {
  name: string;
  label?: string;
  image?: string;
  email?: string;
  phone?: string;
  url?: string;
  summary?: string;
  location?: { city?: string; countryCode?: string };
  profiles?: Profile[];
}

export interface Work {
  name: string;
  position: string;
  startDate?: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

export interface BlockRef {
  type: string;
  enabled?: boolean;
  props?: Record<string, unknown>;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Fact extends Metric {
  chart?: { kind: "bars" | "dots" | "gauge" | "steps"; series?: number[]; share?: number };
}

export interface Hero {
  eyebrow?: string;
  value?: string;
  facts?: Fact[];
  figure?: BlockRef;
}

export interface Case {
  id: string;
  title: string;
  customer: { name: string; kind: "internal" | "external" };
  org?: string;
  period?: string;
  problem: string;
  decision: string;
  why: { alternatives?: { option: string; rejected: string }[]; argument: string };
  result: string;
  metrics?: Metric[];
  stack?: string[];
  figure?: BlockRef;
  featured?: boolean;
  source?: string;
}

export interface Recommendation {
  author: string;
  role: string;
  company?: string;
  relation: "manager" | "peer" | "report" | "client";
  period?: string;
  text: string;
  lang?: string;
  fictional?: boolean;
  consent: { given: boolean; at?: string; via?: string; scope?: "private" | "public" };
  source?: string;
}

export interface StackGroup {
  group: string;
  icon?: "code" | "flow" | "data" | "infra";
  items: { name: string; key?: boolean; at?: string[] }[];
}

// "email", "phone", "website" or a profile network in lower case ("telegram", "github", "instagram"…).
export type ContactKind = string;

export interface Privacy {
  contacts?: Record<ContactKind, boolean>;
  showEmployers?: boolean;
  showDates?: boolean;
  noindex?: boolean;
}

export type ThemeName = "paper" | "night" | "bold" | "editorial";

export interface Theme {
  // A built-in style name or the name of a folder in themes/.
  style?: string;
  name?: ThemeName;
  figureStyle?: import("./look").FigureStyle;
  hero?: import("./look").HeroVariant;
  layout?: import("./look").Layout;
  switcher?: string[];
  tokens?: Partial<Record<"accent" | "accentSoft" | "bg" | "ink" | "fontDisplay" | "fontText", string>>;
}

export interface PageData {
  basics: Basics;
  work?: Work[];
  education?: { institution: string; area?: string; studyType?: string; startDate?: string; endDate?: string; url?: string }[];
  certificates?: { name: string; issuer?: string; date?: string; url?: string }[];
  awards?: { title: string; awarder?: string; date?: string }[];
  x: {
    hero?: Hero;
    cases?: Case[];
    recommendations?: Recommendation[];
    stack?: StackGroup[];
    privacy?: Privacy;
    theme?: Theme;
    page: { blocks: BlockRef[] };
    contact?: { title?: string; text?: string };
    alternates?: { label: string; href: string }[];
    sources?: string[];
  };
}
