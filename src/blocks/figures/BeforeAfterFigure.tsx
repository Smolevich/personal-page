import { change, formatValue, type BeforeAfterProps } from "../../figures/beforeAfter";
import { Plate, useInView } from "../shared";

export function BeforeAfterFigure({ props, fig }: { props: BeforeAfterProps; fig: string }) {
  // Bars are always drawn at full length; seeing the figure only replays the grow-in.
  const [ref, inView] = useInView<HTMLDivElement>();

  const before = props.beforeLabel ?? "до";
  const after = props.afterLabel ?? "после";

  return (
    <div ref={ref}>
      <Plate fig={fig} title={props.title ?? "До и после"}>
        <div className="ba-keys">
          <span>
            <i style={{ background: "var(--line2)" }} />
            {before}
          </span>
          <span>
            <i style={{ background: "var(--acc)" }} />
            {after}
          </span>
        </div>
        <div className="ba" data-play={inView || undefined}>
          {props.metrics.map((metric) => {
            const top = Math.max(metric.before, metric.after) || 1;
            const delta = change(metric);
            return (
              <div key={metric.label} className="ba-row">
                <h5>
                  {metric.label}
                  <span className="ba-delta" data-good={delta.good || undefined}>
                    {delta.text}
                  </span>
                </h5>
                <div className="ba-bar before" aria-label={`${before}: ${formatValue(metric.before, metric.unit)}`}>
                  <div>
                    <s style={{ "--w": `${(metric.before / top) * 100}%` } as React.CSSProperties} />
                  </div>
                  <span>{formatValue(metric.before, metric.unit)}</span>
                </div>
                <div className="ba-bar after" aria-label={`${after}: ${formatValue(metric.after, metric.unit)}`}>
                  <div>
                    <s style={{ "--w": `${(metric.after / top) * 100}%` } as React.CSSProperties} />
                  </div>
                  <span>{formatValue(metric.after, metric.unit)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Plate>
      {props.caption && <p className="fig-caption">{props.caption}</p>}
    </div>
  );
}
