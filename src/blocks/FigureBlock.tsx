import type { BlockRef } from "../lib/types";
import { FIGURES } from "./registry";

export function FigureBlock({ block, fig }: { block: BlockRef; fig: string }) {
  const Figure = FIGURES[block.type];
  return Figure ? <Figure props={block.props ?? {}} fig={fig} /> : null;
}
