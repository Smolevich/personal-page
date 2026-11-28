import type { ComponentType } from "react";
import type { PageData } from "../lib/types";
import { BeforeAfterFigure } from "./figures/BeforeAfterFigure";
import { IsoLineFigure } from "./figures/IsoLineFigure";
import { ProcessFigure } from "./figures/ProcessFigure";
import { ReconcileFigure } from "./figures/ReconcileFigure";
import { Cases } from "./sections/Cases";
import { Contact } from "./sections/Contact";
import { Credentials } from "./sections/Credentials";
import { Hero } from "./sections/Hero";
import { Recommendations } from "./sections/Recommendations";
import { Stack } from "./sections/Stack";
import { Stats } from "./sections/Stats";
import { Timeline } from "./sections/Timeline";

// The contract for a block: a section gets the whole (privacy-cleaned) data plus its own
// props; a figure gets only its props. Every type here has an entry in blocks.json and
// the other way round — registry.test.tsx fails otherwise.

export type SectionComponent = ComponentType<{ data: PageData; props: any }>;
export type FigureComponent = ComponentType<{ props: any; fig: string }>;

export const SECTIONS: Record<string, SectionComponent> = {
  hero: Hero,
  stats: Stats,
  cases: Cases,
  recommendations: Recommendations,
  timeline: Timeline,
  stack: Stack,
  credentials: Credentials,
  contact: Contact,
};

export const FIGURES: Record<string, FigureComponent> = {
  process: ProcessFigure,
  reconcile: ReconcileFigure,
  "before-after": BeforeAfterFigure,
  "iso-line": IsoLineFigure,
};
