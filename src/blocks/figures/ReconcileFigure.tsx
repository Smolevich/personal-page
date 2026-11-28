import { useEffect, useMemo, useState } from "react";
import { resolveReconcile, totals, type ReconcileProps, type RowStatus } from "../../figures/reconcile";
import { Plate, prefersReducedMotion, useInView } from "../shared";

const STATUS_LABEL: Record<RowStatus, string> = { match: "совпало", mismatch: "расхожд.", "no-pair": "нет пары" };
const STATUS_COLOR: Record<RowStatus, string> = { match: "var(--ok)", mismatch: "var(--bad)", "no-pair": "var(--warn)" };
const STEP_MS = 420;

export function ReconcileFigure({ props, fig }: { props: ReconcileProps; fig: string }) {
  const model = useMemo(() => resolveReconcile(props), [props]);
  const sum = totals(model.rows);
  const [ref, inView] = useInView<HTMLDivElement>();
  const [scan, setScan] = useState(-1);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    setScan(0);
  }, [inView]);

  useEffect(() => {
    if (scan < 0 || scan >= model.rows.length) return;
    const timer = setTimeout(() => setScan(scan + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [scan, model.rows.length]);

  const done = scan < 0 || scan >= model.rows.length;
  const readout = done
    ? `${model.rows.length} строк · совпало ${sum.match} · расхождений ${sum.mismatch} · без пары ${sum["no-pair"]}`
    : `сверяю ${model.rows[scan].key}…`;

  return (
    <div ref={ref}>
      <Plate fig={fig} title={model.title} readout={readout}>
        <div className="rec-head">
          <div className="rec-side">
            <b>{model.left.title}</b>
            {model.left.sub && <span>{model.left.sub}</span>}
          </div>
          <div className="mid">ключ</div>
          <div className="rec-side">
            <b>{model.right.title}</b>
            {model.right.sub && <span>{model.right.sub}</span>}
          </div>
        </div>
        <div className="rec-rows">
          {model.rows.map((row, i) => {
            const shown = done || i < scan;
            return (
              <div key={row.key} className="rec-row" data-status={shown ? row.status : undefined} data-scan={i === scan || undefined}>
                <div className={`rec-cell${row.left ? "" : " empty"}`}>
                  <i>{row.key}</i>
                  {row.left ?? "нет записи"}
                </div>
                <div className="rec-link">
                  <em>{shown ? STATUS_LABEL[row.status] : "…"}</em>
                </div>
                <div className={`rec-cell${row.right ? "" : " empty"}`}>
                  <i>{row.key}</i>
                  {row.right ?? "нет записи"}
                </div>
                {row.note && shown && <div className="rec-note">{row.note}</div>}
              </div>
            );
          })}
        </div>
        <div className="rec-sum">
          {(Object.keys(STATUS_LABEL) as RowStatus[]).map((status) => (
            <span key={status}>
              <i style={{ background: STATUS_COLOR[status] }} />
              {status === "match" ? "совпало" : status === "mismatch" ? "расхождение" : "без пары"}: <b>{sum[status]}</b>
            </span>
          ))}
        </div>
      </Plate>
      {(model.caption || model.illustrative) && (
        <p className="fig-caption">{[model.illustrative && "Строки — условный пример.", model.caption].filter(Boolean).join(" ")}</p>
      )}
    </div>
  );
}
