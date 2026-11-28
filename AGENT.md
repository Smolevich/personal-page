# AGENT.md — how to build someone's page with this template

You are turning a person's experience into a page. The input is a `data.json` exported from
find-job, or a résumé and a conversation from scratch. The output is `data/data.json` that
passes `npm test` and `npm run build`, plus theme choices. You rarely need to touch code.

## 1. Facts

- Nothing invented. Every number comes from the person or their documents.
- No number — write the sentence without one. The build warns about a case result with no
  number: ask for it, do not make one up.
- Anything doubtful (a title, a date, who did what) — ask the person.
- Put where facts came from in `x.sources` (`resume`, `linkedin`, `chat:<id>`, `self`).

## 2. Privacy

- Contacts appear only if `x.privacy.contacts.<kind>` is `true`. Ask which ones.
- A recommendation appears only with `consent.given: true`; `scope: "private"` ones vanish once
  the page is indexable. Never set consent on someone's behalf.
- `x.privacy.noindex` stays `true` until the person says «публикуем».
- `showEmployers: false` / `showDates: false` hide company names and dates everywhere.
- `src/lib/privacy.ts` enforces all of this before render; do not route data around it.

## 3. Interview for each case

Cases are the core of the page, and the schema requires every part. Ask in this order and keep
the person's own words where possible:

1. **Customer** — «Для кого это делалось? Это внутренний заказчик (отдел, команда) или внешний
   клиент?» → `customer: { name, kind: "internal" | "external" }`.
2. **Situation** — «Что было сломано или медленно до вас и во что это обходилось? Есть цифра
   "до"?» → `problem`.
3. **Decision** — «Что вы решили сделать и что конкретно построили?» → `decision`.
4. **Why this decision** — «Какие ещё варианты рассматривали и почему отказались от каждого?
   Какой аргумент всё решил?» → `why.alternatives[] { option, rejected }`, `why.argument`.
5. **Result** — «Что изменилось? Какая цифра "после"? Кто это подтвердит?» → `result`, and up to
   three `metrics { value, label }`.

Then pick a figure for the case (section 5). Two or three strong cases beat five weak ones.

## 4. Steps

1. `npm ci` → `npm test` (green before you change anything).
2. Fill `data/data.json` from the input; ask the case questions above for what is missing.
3. Ask three questions about taste: tone (strict / warm / bold), a favourite colour or brand,
   what matters more (cases or career path). Map them to `x.theme` (section 6).
4. `npm test && npm run build`, then look at the page at **375 px and 1280 px**: no horizontal
   scroll, every theme in the switcher readable.
5. Deploy following the person's choice (deploy guides: `docs/deploy.md`, coming next).

## 5. Choosing blocks

**Read [`blocks.json`](blocks.json) first.** It lists every block with `kind` (section or
figure), `purpose`, `use` (when it fits), `reads` (which data it draws from), the `props`
schema, `presets` and an `example`. Copy the example and adjust it.

- The page is `x.page.blocks`, top to bottom: `{ "type", "props", "enabled" }`. Reorder freely;
  `enabled: false` keeps a block in the file but off the page.
- Typical orders: strong cases — hero → stats → cases → recommendations → timeline → stack →
  contact; a career story — hero → timeline → cases → stack → contact; a first job — hero →
  stack → cases → contact, no stats.
- Figures go in `x.hero.figure` or a case's `figure`. Give each case a different figure:
  - a workflow, saga or pipeline that can fail midway → `process` (a preset, or your own `steps`,
    `exits`, `retry`, `compensation`);
  - two lists that must agree (sync, migration, accounting, dedup) → `reconcile`;
  - measured improvements → `before-after`;
  - a system someone runs, for the hero → `iso-line`.
- A preset fills every field you leave out. Replace `steps` and the preset's exits, retry and
  compensation that point at missing steps are dropped.
- Skip a block rather than fill it with filler.

## 6. Look

Read `styles` in [`blocks.json`](blocks.json): four tested styles, each a combination of a
palette (colours + font pair), a figure style, a hero variant and a layout, with a line on whom
it fits.

- Set `x.theme.style` and stop there unless the person asks for more. Map the taste answers:
  strict/technical → `blueprint` or `console`, warm/stories → `editorial`, loud/confident →
  `poster`.
- Mix single axes only on request: `x.theme.name` (palette), `figureStyle`, `hero`, `layout`.
  A portrait hero needs `basics.image`; a number hero needs `x.hero.facts[0]`; a timeline hero
  needs dated `work`.
- `x.theme.tokens` (`accent`, `accentSoft`, `bg`, `ink`, `fontDisplay`, `fontText`) recolours
  without touching CSS.
- `x.theme.switcher` offers styles to the visitor; leave it out on a real page unless asked.
- Deeper: palettes live in `src/theme/tokens.css` and `src/theme/looks.css`, the other axes in
  `looks.css`, keyed by `data-skin` / `data-figure` / `data-hero` / `data-layout` on `.pp`.

## 7. Adding a block type

1. Write the component in `src/blocks/sections/` (gets `{ data, props }`) or
   `src/blocks/figures/` (gets `{ props, fig }`). Keep logic in a pure module next to it
   (`src/figures/*.ts`) and test that.
2. Register it in `src/blocks/registry.tsx`.
3. Add its entry to `blocks.json` with `kind`, `purpose`, `use`, `props` schema and `example`.
   `registry.test.tsx` fails until the registry and the catalog agree, and it renders your
   example.
4. Styles go in `src/theme/page.css` and use only tokens, so every theme works.

Do not change the meaning of existing fields in `schema/data.schema.json` (find-job exports
against it) and do not weaken `privacy.ts`.

## 8. Before publishing

- `npm test` and `npm run build` are green.
- No horizontal scroll at 375 px; each offered theme reads well.
- Links work; contacts are the ones the person approved.
- The link preview has a title and description (`<head>` of `dist/index.html`).
- `noindex` is off only after the person said «публикуем».
