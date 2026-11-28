import type { Fact, PageData } from "../../lib/types";
import { useLook } from "../lookContext";

function MiniChart({ chart }: { chart: NonNullable<Fact["chart"]> }) {
  const series = chart.series?.length ? chart.series : [1, 2, 3, 4];
  const top = Math.max(...series) || 1;
  const share = Math.max(0, Math.min(1, chart.share ?? 0.5));

  if (chart.kind === "dots") {
    const cols = 20;
    const rows = 4;
    const lit = Math.round(share * cols * rows);
    return (
      <svg className="mi" viewBox="0 0 200 44" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
        {Array.from({ length: cols * rows }, (_, i) => (
          <circle key={i} cx={5 + (i % cols) * 10} cy={5 + Math.floor(i / cols) * 11} r="3.4" fill={i < lit ? "var(--acc)" : "var(--line2)"} />
        ))}
      </svg>
    );
  }
  if (chart.kind === "gauge") {
    const angle = Math.PI * (1 - share);
    const x = 50 + 40 * Math.cos(angle);
    const y = 50 - 40 * Math.sin(angle);
    return (
      <svg className="mi" viewBox="0 0 100 56" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
        <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="var(--line2)" strokeWidth="7" strokeLinecap="round" />
        <path d={`M10 50 A40 40 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`} fill="none" stroke="var(--acc)" strokeWidth="7" strokeLinecap="round" />
        <circle cx={x} cy={y} r="5" fill="var(--surface)" stroke="var(--acc)" strokeWidth="2.5" />
      </svg>
    );
  }
  if (chart.kind === "steps") {
    const w = 200 / series.length;
    const points = series.flatMap((value, i) => {
      const y = 40 - (value / top) * 34;
      return [`${i * w},${y.toFixed(1)}`, `${(i + 1) * w},${y.toFixed(1)}`];
    });
    return (
      <svg className="mi" viewBox="0 0 200 44" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={`0,44 ${points.join(" ")} 200,44`} fill="var(--acc-soft)" stroke="none" />
        <polyline points={points.join(" ")} fill="none" stroke="var(--acc)" strokeWidth="2.5" />
      </svg>
    );
  }
  const w = 200 / series.length;
  return (
    <svg className="mi" viewBox="0 0 200 44" preserveAspectRatio="none" aria-hidden="true">
      {series.map((value, i) => {
        const h = Math.max(3, (value / top) * 40);
        return <rect key={i} x={i * w + 2} y={44 - h} width={w - 4} height={h} rx="2" fill={i >= series.length - 3 ? "var(--acc)" : "var(--line2)"} />;
      })}
    </svg>
  );
}

export function Stats({ data }: { data: PageData }) {
  const look = useLook();
  // The number hero already shows the first fact in full size.
  const facts = (data.x.hero?.facts ?? []).slice(look.hero === "number" ? 1 : 0);
  if (!facts.length) return null;
  return (
    <section className="stats-section" aria-label="Цифры">
      <div className="stats">
        {facts.map((fact) => (
          <div key={fact.label} className="stat">
            {fact.chart && <MiniChart chart={fact.chart} />}
            <b>{fact.value}</b>
            <span>{fact.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
