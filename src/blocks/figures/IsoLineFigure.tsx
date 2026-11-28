import { useEffect, useMemo, useRef } from "react";
import { isoLine } from "../../figures/isoLine";
import { useLook } from "../lookContext";
import { Plate, prefersReducedMotion, useInView } from "../shared";

export interface IsoLineProps {
  stations: string[];
  label?: string;
  title?: string;
  caption?: string;
}

const LOOP_MS = 7000;

// The same line as a flat schematic: readable at any width, animated by CSS alone.
function FlatLine({ props, fig }: { props: IsoLineProps; fig: string }) {
  const n = props.stations.length;
  return (
    <div>
      <Plate fig={fig} title={props.title}>
        <div className="fl" style={{ "--n": n } as React.CSSProperties}>
          {props.label && (
            <div className="fl-cab">
              <b>{props.label}</b>
              <span>управляет линией</span>
            </div>
          )}
          <ol className="fl-line">
            {props.stations.map((station, i) => (
              <li key={station} className="fl-st" style={{ "--i": i } as React.CSSProperties}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <b>{station}</b>
                <s className="fl-lamp" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="fl-track" aria-hidden="true">
            <span className="fl-crate" />
          </div>
        </div>
      </Plate>
      {props.caption && <p className="fig-caption">{props.caption}</p>}
    </div>
  );
}

export function IsoLineFigure({ props, fig }: { props: IsoLineProps; fig: string }) {
  const look = useLook();
  return look.figureStyle === "iso" ? <IsoLine props={props} fig={fig} /> : <FlatLine props={props} fig={fig} />;
}

function IsoLine({ props, fig }: { props: IsoLineProps; fig: string }) {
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
