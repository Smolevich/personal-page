import { useEffect, useMemo, useState } from "react";
import { frames, resolveProcess, scenarios, type ProcessProps, type Scenario, type StepState } from "../../figures/process";
import { Plate, prefersReducedMotion, useInView } from "../shared";

const STATE_LABEL: Record<StepState, string> = {
  wait: "ждёт",
  run: "идёт",
  ok: "готово",
  retry: "повтор",
  bad: "сбой",
  undo: "откат",
  skip: "пропуск",
};

const SCENARIO_LABEL: Record<Scenario, string> = { happy: "Успех", retry: "Повтор", compensation: "Откат", exit: "Выход" };
const FRAME_MS = 850;

export function ProcessFigure({ props, fig }: { props: ProcessProps; fig: string }) {
  const process = useMemo(() => resolveProcess(props), [props]);
  const options = scenarios(process);
  const [scenario, setScenario] = useState<Scenario>("happy");
  const run = useMemo(() => frames(process, scenario), [process, scenario]);
  const [at, setAt] = useState(run.length - 1);
  const [ref, inView] = useInView<HTMLDivElement>();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (inView) play("happy");
  }, [inView]);

  useEffect(() => {
    if (!playing) return;
    if (at >= run.length - 1) return setPlaying(false);
    const timer = setTimeout(() => setAt(at + 1), FRAME_MS);
    return () => clearTimeout(timer);
  }, [playing, at, run.length]);

  function play(next: Scenario) {
    setScenario(next);
    if (prefersReducedMotion()) {
      setAt(Number.MAX_SAFE_INTEGER);
      return;
    }
    setAt(0);
    setPlaying(true);
  }

  const frame = run[Math.min(at, run.length - 1)];

  return (
    <div ref={ref}>
      <Plate fig={fig} title={process.title} readout={frame.readout}>
        <div className="fig-tools">
          <div className="seg" role="group" aria-label="Сценарий">
            {options.map((option) => (
              <button key={option} type="button" aria-pressed={scenario === option} onClick={() => play(option)}>
                {SCENARIO_LABEL[option]}
              </button>
            ))}
          </div>
        </div>
        <ol className="proc-steps" style={{ "--n": process.steps.length } as React.CSSProperties}>
          {process.steps.map((step, i) => (
            <li key={step.id} className="pstep" data-state={frame.states[i]}>
              <div className="pbox">
                <i>{String(i + 1).padStart(2, "0")}</i>
                <b>{step.title}</b>
                {step.sub && <span>{step.sub}</span>}
                <em className="pchip">{STATE_LABEL[frame.states[i]]}</em>
              </div>
              {process.retry?.at === step.id && (
                <div className="ptag retry" data-on={frame.retryOn || undefined}>
                  <b>↻ до {process.retry.attempts} попыток</b>
                  {process.retry.label}
                </div>
              )}
              {process.exits.map((exit, e) =>
                exit.after === step.id ? (
                  <div key={exit.label} className="ptag exit" data-tone={exit.tone ?? "skip"} data-on={frame.exitOn === e || undefined}>
                    <b>→ {exit.label}</b>
                    {exit.reason}
                  </div>
                ) : null,
              )}
            </li>
          ))}
        </ol>
        <div className="pflow">
          {process.compensation && (
            <div className="pline comp" data-on={frame.compensationOn || undefined}>
              ↩ {process.compensation.label}
            </div>
          )}
          <div className="pline out" data-on={frame.outcomeOn || undefined}>
            ✓ {process.outcome || "готово"}
          </div>
        </div>
      </Plate>
      {process.caption && <p className="fig-caption">{process.caption}</p>}
    </div>
  );
}
