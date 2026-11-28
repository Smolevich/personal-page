export interface Step {
  id: string;
  title: string;
  sub?: string;
}

export interface Exit {
  after: string;
  label: string;
  reason?: string;
  tone?: "skip" | "fail";
}

export interface ProcessProps {
  preset?: PresetName;
  title?: string;
  steps?: Step[];
  exits?: Exit[];
  retry?: { at: string; label?: string; attempts?: number };
  compensation?: { from: string; label?: string };
  outcome?: string;
  caption?: string;
}

export type PresetName = "supplier-order" | "procurement" | "ticket-booking" | "job-search";

export interface Process {
  title: string;
  steps: Step[];
  exits: Exit[];
  retry?: { at: string; label: string; attempts: number };
  compensation?: { from: string; label: string };
  outcome: string;
  caption?: string;
}

export const PRESETS: Record<PresetName, Process> = {
  "supplier-order": {
    title: "Заказ поставщику",
    steps: [
      { id: "collect", title: "Собрать заказ", sub: "позиции от кафе" },
      { id: "confirm", title: "Подтвердить у поставщика", sub: "цена и наличие" },
      { id: "pay", title: "Оплатить", sub: "счёт поставщика" },
      { id: "receive", title: "Принять на склад", sub: "сверка с накладной" },
    ],
    exits: [
      { after: "collect", label: "Пустой заказ", reason: "кафе ничего не заказало — дальше не идём", tone: "skip" },
      { after: "confirm", label: "Нет в наличии", reason: "поставщик отказал — заказ уходит другому", tone: "fail" },
    ],
    retry: { at: "confirm", label: "поставщик не ответил — повтор", attempts: 3 },
    compensation: { from: "pay", label: "оплата не прошла — отменить подтверждение у поставщика" },
    outcome: "товар на складе до открытия",
  },
  procurement: {
    title: "Закупка",
    steps: [
      { id: "request", title: "Заявка", sub: "что и сколько" },
      { id: "approve", title: "Согласование", sub: "бюджет и руководитель" },
      { id: "tender", title: "Тендер", sub: "три предложения" },
      { id: "contract", title: "Договор", sub: "подпись сторон" },
      { id: "delivery", title: "Поставка", sub: "приёмка" },
    ],
    exits: [
      { after: "approve", label: "Отклонена", reason: "бюджет на квартал исчерпан", tone: "fail" },
      { after: "tender", label: "Нет предложений", reason: "заявка возвращается автору", tone: "skip" },
    ],
    retry: { at: "tender", label: "мало участников — продлить приём", attempts: 2 },
    compensation: { from: "contract", label: "договор не подписан — вернуть бюджет и закрыть тендер" },
    outcome: "поставка принята",
  },
  "ticket-booking": {
    title: "Бронирование билета",
    steps: [
      { id: "search", title: "Найти рейс", sub: "даты и цена" },
      { id: "hold", title: "Удержать место", sub: "15 минут" },
      { id: "pay", title: "Оплатить", sub: "карта пассажира" },
      { id: "issue", title: "Выписать билет", sub: "у перевозчика" },
    ],
    exits: [{ after: "search", label: "Нет рейсов", reason: "предлагаем соседние даты", tone: "skip" }],
    retry: { at: "hold", label: "место заняли — берём следующее", attempts: 3 },
    compensation: { from: "issue", label: "билет не выписан — вернуть деньги и снять бронь" },
    outcome: "билет у пассажира",
  },
  "job-search": {
    title: "Поиск вакансий",
    steps: [
      { id: "collect", title: "Собрать вакансии", sub: "из нескольких сайтов" },
      { id: "filter", title: "Отфильтровать", sub: "зарплата, формат, стек" },
      { id: "match", title: "Подобрать", sub: "сравнить с резюме" },
      { id: "apply", title: "Откликнуться", sub: "письмо под вакансию" },
    ],
    exits: [
      { after: "filter", label: "Не подходит", reason: "зарплата ниже порога", tone: "skip" },
      { after: "match", label: "Слабое совпадение", reason: "меньше 60 % требований", tone: "skip" },
    ],
    retry: { at: "collect", label: "сайт не ответил — повтор", attempts: 3 },
    compensation: { from: "apply", label: "отклик не ушёл — убрать из «отправленных»" },
    outcome: "отклик отправлен",
  },
};

export function resolveProcess(props: ProcessProps): Process {
  const base: Process = props.preset ? PRESETS[props.preset] : { title: "Процесс", steps: [], exits: [], outcome: "готово" };
  const steps = props.steps ?? base.steps;
  const ids = new Set(steps.map((step) => step.id));
  // Preset branches that point at steps the data replaced would hang off nothing.
  const retry = props.retry ? { label: "повтор", attempts: 3, ...base.retry, ...props.retry } : base.retry;
  const compensation = props.compensation ? { label: "откат", ...base.compensation, ...props.compensation } : base.compensation;
  return {
    title: props.title ?? base.title,
    steps,
    exits: (props.exits ?? base.exits).filter((exit) => ids.has(exit.after)),
    retry: retry && ids.has(retry.at) ? retry : undefined,
    compensation: compensation && ids.has(compensation.from) ? compensation : undefined,
    outcome: props.outcome ?? base.outcome,
    caption: props.caption ?? base.caption,
  };
}

export type StepState = "wait" | "run" | "ok" | "retry" | "bad" | "undo" | "skip";
export type Scenario = "happy" | "retry" | "compensation" | "exit";

export interface Frame {
  states: StepState[];
  retryOn: boolean;
  exitOn?: number;
  compensationOn: boolean;
  outcomeOn: boolean;
  readout: string;
}

export function scenarios(process: Process): Scenario[] {
  return [
    "happy",
    ...(process.retry ? (["retry"] as const) : []),
    ...(process.compensation ? (["compensation"] as const) : []),
    ...(process.exits.length ? (["exit"] as const) : []),
  ];
}

// The whole run as a list of frames: the client plays them, the prerender shows the last one.
export function frames(process: Process, scenario: Scenario): Frame[] {
  const n = process.steps.length;
  const indexOf = (id: string) => process.steps.findIndex((step) => step.id === id);
  const out: Frame[] = [];
  const states: StepState[] = Array(n).fill("wait");
  const push = (readout: string, extra: Partial<Frame> = {}) =>
    out.push({ states: [...states], retryOn: false, compensationOn: false, outcomeOn: false, readout, ...extra });

  const runThrough = (from: number, to: number) => {
    for (let i = from; i < to; i++) {
      states[i] = "run";
      push(`шаг ${i + 1}: ${process.steps[i].title}`);
      states[i] = "ok";
    }
  };

  if (scenario === "retry" && process.retry) {
    const at = indexOf(process.retry.at);
    runThrough(0, at);
    for (let attempt = 1; attempt < process.retry.attempts; attempt++) {
      states[at] = "retry";
      push(`${process.retry.label} · попытка ${attempt + 1} из ${process.retry.attempts}`, { retryOn: true });
    }
    states[at] = "ok";
    runThrough(at + 1, n);
    push(`готово после повтора: ${process.outcome}`, { outcomeOn: true });
  } else if (scenario === "compensation" && process.compensation) {
    const from = indexOf(process.compensation.from);
    runThrough(0, from);
    states[from] = "bad";
    push(`сбой на шаге ${from + 1}: ${process.steps[from].title}`);
    for (let i = from - 1; i >= 0; i--) {
      states[i] = "undo";
      push(`откат шага ${i + 1}`, { compensationOn: true });
    }
    for (let i = from + 1; i < n; i++) states[i] = "skip";
    push(process.compensation.label, { compensationOn: true });
  } else if (scenario === "exit" && process.exits.length) {
    const exit = process.exits[0];
    const after = indexOf(exit.after);
    runThrough(0, after + 1);
    for (let i = after + 1; i < n; i++) states[i] = "skip";
    push(`${exit.label}${exit.reason ? `: ${exit.reason}` : ""}`, { exitOn: 0 });
  } else {
    runThrough(0, n);
    push(`готово: ${process.outcome}`, { outcomeOn: true });
  }
  return out;
}
