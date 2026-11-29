# AGENT.md — how to build someone's page with this template

The template exists to let anyone — in IT or not — lay out their experience as compactly,
truthfully and clearly as possible, for themselves and for others. A cook, a teacher, a nurse
or an engineer get the same blocks; only the words and the figures' presets differ.

**Input:** a `data.json` exported from find-job, or a résumé / a short bio and a conversation.
**Output:** `data/data.json` that passes `npm test` and `npm run build`.
**Interview gate — read this first.** Do not copy an example, scaffold, edit `data/data.json`,
run `npm` or pick a style until the interview is done and the person has confirmed the cases
(the checklist is in [INTERVIEW.md](INTERVIEW.md#gate), "Gate"). A page built from a one-line bio is
the failure this template exists to prevent. Only a batch run with nobody to talk to skips the
gate (see section 2).

**A basic page is one edited file: `data/data.json`.** You do not touch code, tests or CSS. If a
test fails after you only edited `data/data.json`, that is a bug in the template — report it
instead of editing the test.

Once the gate is passed, start by copying the example closest to the person: `data/examples/rollo.json` (a tech lead,
three cases) or `data/examples/chef.json` (a chef and bistro owner, three cases).

## 1. Facts

- Nothing invented. Every number comes from the person or their documents.
- An estimate is marked: `≈ 20 %` or a range. No number — write the result in words. The build
  then warns that a result has no number; that warning is fine, a made-up number is not.
- Employers, clients and people are named only with permission; under an NDA, generalise.
- Put where facts came from in `x.sources` (`resume`, `linkedin`, `chat:<id>`, `self`).

## 2. The interview

Run the interview in the person's language: ask, confirm and read back in whatever language they write
to you in, and keep the case text in `data.json` in that language too, unless they ask otherwise.
The question files are bilingual (Russian and English); translate the questions on the fly for any
other language.

People undersell themselves. Follow **[INTERVIEW.md](INTERVIEW.md)**: the process (one question
at a time, a follow-up ladder, playback, minimum depth, stop rules), honesty rules, a warm-up by
job, probes that surface hidden impact, probes per field, before/after numbers and a self-check.

The flow in short: send **[QUESTIONNAIRE.md](QUESTIONNAIRE.md)** → the person fills it in on their own → you
read it and ask only targeted follow-ups with the ladder (what exactly you did / for whom / what
changed / number or proof / why this way), one empty step at a time → read each case back and get
«верно» or a correction → the gate → build. If the person prefers talking, fall back to the
chat-only interview: send the opening message → warm up by job → for each case climb the ladder
(what exactly you did / for whom / what changed / number or proof / why this way) → read the case
back in the person's words and get «верно» or a correction → only then write it down. One question
per message, two at most; never a list of twenty. A chat assistant does not paste the whole
questionnaire either: it asks 1–2 questions from it at a time. Aim for 3 cases, each with situation → decision
→ why → result; fewer only with a one-line note in the report saying why.

### Save everything to `interview/answers.md`

From the first message, keep a running log in `interview/answers.md` (start it from
[`interview/answers.example.md`](interview/answers.example.md)). Append as you go, never overwrite
or rewrite earlier entries, and date each entry:

- the questionnaire answers, verbatim;
- every follow-up question and the person's answer;
- each case you read back, with every fact marked `confirmed`, `estimate ≈` or `not confirmed`.

`data/data.json` is built from this file, and **only from what the person confirmed for the page**.
Anything `not confirmed` stays in the log and never reaches `data.json`.

`interview/` is in `.gitignore` on purpose: a free GitHub Pages repo is public, and the log holds raw
answers. If the person wants the history in git, they need a private repo; tell them so rather than
un-ignoring the folder.

**Result check before building.** Each case has a number or the person's explicit "there is no
number"; every thanks or feedback mentioned in the interview is a `x.recommendations` entry or the
person said to omit it ([INTERVIEW.md](INTERVIEW.md), "Result check"). The build's "result has no
number" warning is not a substitute for asking.

Each case needs, in this order (the schema requires all of them):

| Field | Ask |
|---|---|
| `customer {name, kind}` | Who was it for — `internal` (a department, a team) or `external` (a client)? |
| `problem` | What was wrong before, and what did it cost? |
| `decision` | What did you decide and actually do? |
| `why {alternatives[], argument}` | What else was considered, why not that, what settled it? |
| `result` (+ up to 3 `metrics`) | What changed, in numbers if there are any? |

If the person only names rejected options, `why.argument` is one sentence on why the chosen path
is better, built from their own words — read it back to them. Two or three strong cases beat
five weak ones.

When you cannot talk to the person (a batch run), write the questions you would ask in your
report and take the most conservative reading of the input.

### If you have no repo access (ChatGPT / Claude web)

You cannot create the repository, edit files or enable Pages, so say so plainly at the start. Do
the interview and the result check as usual, then give the person:

1. The steps: open https://github.com/Smolevich/personal-page → **Use this template → Create a new
   repository** (Public) → open `data/data.json` → pencil icon, replace all with your JSON →
   **Commit changes** → **Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**
   (after the first green deploy in the Actions tab; details in [docs/deploy.md](docs/deploy.md)).
2. The final `data.json` in **one** code block, ready to copy, checked against
   `schema/data.schema.json` as far as you can.
3. The content of `interview/answers.md` as a separate downloadable file or copyable block. The
   folder is git-ignored, so it is the only copy of the raw answers.

## 3. Privacy — automatic, do not work around it

- Default deny: a contact appears only if its flag in `x.privacy.contacts` is `true` — `email`,
  `phone`, `website` (for `basics.url`) and each profile network in lower case (`telegram`,
  `linkedin`, `github`, `instagram`…). Do not type contacts into prose (`x.contact.text`, the
  summary); the build warns if you do.
- A recommendation appears only with `consent.given: true`. If the person has not asked the
  author yet, keep it in the file with `"consent": { "given": false }` — it is dropped before
  render (including the hero quote), and it is ready once consent arrives. Do not disable
  blocks to hide it.
- `x.privacy.noindex` stays `true` (the default) until the person says «публикуем».
- `showEmployers: false` / `showDates: false` hide company names and dates everywhere.
- `src/lib/privacy.ts` enforces all of this before anything is rendered or bundled.

## 4. Steps

0. The interview gate is passed ([INTERVIEW.md](INTERVIEW.md#gate)).
1. `npm ci`, then `npm test` — green before you change anything.
2. Copy the closest example over `data/data.json` and replace its content with the person's.
   Remove `alternates` and the example's `switcher` unless the person wants them.
3. Ask three questions about taste: tone (strict / warm / loud), a favourite colour, what
   matters more (cases or the path). Map them to a style (section 6).
4. `npm test && npm run build`. Build errors name the exact field (`x.cases[1].figure.props/preset
   must be equal to one of the allowed values: …`).
5. Look at the page with `npm run preview` at **375 px and 1280 px**: no horizontal scroll, the
   figures read in plain words. If you have no browser, say in your report that the visual
   check is still to be done by the person.
6. Deploy following the person's choice: [`docs/deploy.md`](docs/deploy.md) — GitHub Pages (public
   repo), Cloudflare Pages + own domain (private repo), own server + Cloudflare Tunnel, local Docker.
   Cloudflare is optional; the minimal path is GitHub Pages. If the person asks why a piece is
   needed, point to the [README table](README.md#when-you-need-what) instead of explaining ad hoc.

## 5. Choosing blocks

**Read [`blocks.json`](blocks.json).** Every block has `kind` (section or figure), `purpose`,
`use` (when it fits), `reads` (which data it draws from), the `props` schema, `presets` and an
`example`.

- The page is `x.page.blocks`, top to bottom: `{ "type", "props", "enabled" }`. Reorder freely;
  `enabled: false` keeps a block in the file but off the page.
- Typical orders: strong cases — hero → stats → cases → recommendations → timeline → stack →
  contact; a career story — hero → timeline → cases → stack → contact; a first job — hero →
  stack → cases → contact, no stats.
- **Ten-second scan:** a stranger to the field should get the person from the hero sentence,
  the four stat cards and the case titles alone. Write those in plain words, without jargon.
- Figures go in `x.hero.figure` or a case's `figure`; give each case a different one:
  - something done in steps that can fail midway → `process` (presets: supplier-order,
    procurement, ticket-booking, job-search, venue-launch, renovation, event, client-care; or
    your own `steps`, `exits`, `retry`, `compensation`);
  - two lists that must agree → `reconcile` (warehouse-ledger, bank-accounting,
    catalog-marketplace, crm-billing, budget-plan-fact, schedule-attendance). Preset rows are
    shown with «Строки — условный пример»; give your own `rows` when the person has a real one;
  - measured improvements → `before-after`;
  - a flow of work with 2–5 stages, for the hero → `iso-line`. In the isometric style it is a
    machine line, which suits physical flows (a kitchen, a warehouse, a workshop, a pipeline);
    for care and service work (a clinic visit, a lesson, a consultation) pick a style with
    flat or sketch figures, or leave the hero without a figure.
- A preset fills every field you leave out. Replace `steps`, and the preset's exits, retry and
  compensation that point at missing steps are dropped.
- `x.stack[].items[].at` (where a skill was used) is optional — leave it out rather than guess.
  The stack is "skills": practices, techniques, tools, languages — not only software.
- Qualifications (education, licences, certificates, awards) go in the standard JSON Resume
  fields `education`, `certificates`, `awards` and show through the `credentials` block. In
  regulated professions put it high on the page.
- Skip a block rather than fill it with filler.

## 6. Look

Read `styles` in [`blocks.json`](blocks.json): four tested styles, each a palette (colours +
font pair), a figure style, a hero variant and a layout, with a line on whom it fits.

- Set `x.theme.style` and stop there unless the person asks for more: strict/technical →
  `blueprint` or `console`, warm/stories → `editorial`, loud/confident → `poster`.
- Mix single axes only on request: `x.theme.name` (palette), `figureStyle`, `hero`, `layout`.
  A portrait hero needs `basics.image`; a number hero needs `x.hero.facts[0]`; a timeline hero
  needs dated `work`.
- `x.theme.tokens` (`accent`, `accentSoft`, `bg`, `ink`, `fontDisplay`, `fontText`) recolours
  without touching CSS.
- Deeper: palettes live in `src/theme/tokens.css` and `src/theme/looks.css`, the other axes in
  `looks.css`, keyed by `data-skin` / `data-figure` / `data-hero` / `data-layout` on `.pp`.

## 7. Adding a block type or a preset

1. Write the component in `src/blocks/sections/` (gets `{ data, props }`) or
   `src/blocks/figures/` (gets `{ props, fig }`). Keep logic in a pure module
   (`src/figures/*.ts`) and test that.
2. Register it in `src/blocks/registry.tsx`.
3. Add its entry to `blocks.json` with `kind`, `purpose`, `use`, `props` schema and `example`.
   `registry.test.tsx` fails until the registry and the catalog agree, and it renders your
   example.
4. Styles go in `src/theme/page.css` / `looks.css` and use only tokens, so every style works.

A new preset for `process` or `reconcile`: add it to `PRESETS` in `src/figures/process.ts` or
`reconcile.ts`, and to that block's `presets` and `preset.enum` in `blocks.json`.

Do not change the meaning of existing fields in `schema/data.schema.json` (find-job exports
against it) and do not weaken `privacy.ts`.

## 8. Before publishing

- `npm test` and `npm run build` are green.
- No horizontal scroll at 375 px; the chosen style reads well.
- The ten-second scan works for someone outside the field.
- Links work; contacts are the ones the person approved; names only with permission.
- The link preview has a title and description (`<head>` of `dist/index.html`).
- `noindex` is off only after the person said «публикуем».
