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

export type PresetName =
  | "supplier-order"
  | "procurement"
  | "ticket-booking"
  | "job-search"
  | "venue-launch"
  | "renovation"
  | "event"
  | "client-care";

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
  "venue-launch": {
    title: "Открытие точки",
    steps: [
      { id: "place", title: "Найти помещение", sub: "трафик и аренда" },
      { id: "permits", title: "Разрешения", sub: "санитария, пожарные" },
      { id: "fitout", title: "Ремонт и оборудование", sub: "под меню и поток" },
      { id: "team", title: "Набрать команду", sub: "и обучить" },
      { id: "open", title: "Открыться", sub: "мягкий старт" },
    ],
    exits: [{ after: "place", label: "Не подошло место", reason: "мало людей рядом — ищем дальше", tone: "skip" }],
    retry: { at: "permits", label: "замечания проверки — исправить и подать снова", attempts: 2 },
    compensation: { from: "open", label: "старт сорван — отложить открытие, команду на другие точки" },
    outcome: "точка работает",
  },
  renovation: {
    title: "Ремонт",
    steps: [
      { id: "plan", title: "Смета и план", sub: "что, где, за сколько" },
      { id: "buy", title: "Закупка материалов", sub: "по смете" },
      { id: "rough", title: "Черновые работы", sub: "стены, коммуникации" },
      { id: "finish", title: "Чистовая отделка", sub: "и приёмка" },
    ],
    exits: [{ after: "plan", label: "Не влезли в бюджет", reason: "урезаем объём до утверждения", tone: "skip" }],
    retry: { at: "buy", label: "нет нужного в наличии — ищем замену", attempts: 3 },
    compensation: { from: "finish", label: "брак отделки — вернуть материал, переделать за счёт бригады" },
    outcome: "ремонт сдан в срок",
  },
  event: {
    title: "Мероприятие",
    steps: [
      { id: "idea", title: "Формат и бюджет", sub: "для кого и зачем" },
      { id: "venue", title: "Площадка и подрядчики", sub: "договоры" },
      { id: "invite", title: "Приглашения", sub: "регистрация гостей" },
      { id: "day", title: "День события", sub: "сценарий по минутам" },
    ],
    exits: [{ after: "invite", label: "Мало регистраций", reason: "переносим или меняем формат", tone: "skip" }],
    retry: { at: "venue", label: "площадка отказала — следующая из списка", attempts: 3 },
    compensation: { from: "day", label: "отмена — вернуть предоплаты и билеты гостям" },
    outcome: "событие прошло",
  },
  "client-care": {
    title: "Сопровождение клиента",
    steps: [
      { id: "request", title: "Обращение", sub: "что случилось" },
      { id: "diagnose", title: "Разобраться", sub: "уточнить детали" },
      { id: "solve", title: "Решить", sub: "сделать или назначить" },
      { id: "follow", title: "Проверить через неделю", sub: "всё ли в порядке" },
    ],
    exits: [{ after: "request", label: "Не наш вопрос", reason: "передаём тем, кто поможет", tone: "skip" }],
    retry: { at: "diagnose", label: "клиент не на связи — перезвонить", attempts: 3 },
    compensation: { from: "follow", label: "проблема вернулась — извиниться и вернуть деньги" },
    outcome: "клиент доволен и остаётся",
  },
};

export function resolveProcess(props: ProcessProps): Process {
  const base: Process = props.preset ? PRESETS[props.preset] : { title: "Процесс", steps: [], exits: [], outcome: "" };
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

// Without an outcome in the data the readout must not say "готово: готово".
const done = (lead: string, outcome: string) => (outcome ? `${lead}: ${outcome}` : lead);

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
    push(done("готово после повтора", process.outcome), { outcomeOn: true });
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
    push(done("готово", process.outcome), { outcomeOn: true });
  }
  return out;
}
