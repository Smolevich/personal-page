import { useEffect, useMemo, useRef } from "react";
import { isoLine } from "../../figures/isoLine";
import { prefersReducedMotion, useInView } from "../shared";

export interface IsoLineProps {
  stations: string[];
  label?: string;
  title?: string;
  caption?: string;
}

const LOOP_MS = 7000;

export function IsoLineFigure({ props, fig }: { props: IsoLineProps; fig: string }) {
  const model = useMemo(() => isoLine(props.stations, props.label, props.title), [props]);
  const stage = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView<HTMLDivElement>();

  // The crate and lamps move through refs in one rAF loop: no React render per frame.
  useEffect(() => {
    const root = stage.current;
    if (!inView || !root || prefersReducedMotion()) return;
    const crate = root.querySelector<SVGGElement>('[data-part="crate"]');
    const lamps = [...root.querySelectorAll<SVGGElement>(".lamp")];
    const traces = [...root.querySelectorAll<SVGPathElement>(".trace")];
    const [from, to] = model.belt;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = ((now - start) % LOOP_MS) / LOOP_MS;
      const x = from + (to - from) * Math.min(1, t * 1.15);
      crate?.setAttribute("transform", model.crateAt(x));
      model.stations.forEach((sx, i) => {
        const state = x > sx + 12 ? "ok" : x > sx - 16 ? "run" : "";
        if (state) lamps[i]?.setAttribute("data-state", state);
        else lamps[i]?.removeAttribute("data-state");
        traces[i]?.style.setProperty("opacity", state === "run" ? "1" : "0");
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, model]);

  return (
    <div ref={ref}>
      <div className="plate">
        <span className="corner fig">{fig}</span>
        {props.title && <span className="corner title">{props.title}</span>}
        <div ref={stage} className="iso-stage" dangerouslySetInnerHTML={{ __html: model.svg }} />
      </div>
      <div className="legend">
        {props.stations.map((station, i) => (
          <span key={station}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            {station}
          </span>
        ))}
        {props.caption && <span>· {props.caption}</span>}
      </div>
    </div>
  );
}
