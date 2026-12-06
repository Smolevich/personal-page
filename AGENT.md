# AGENT.md — how to build someone's page with this template

> **You work strictly by this file.** The rules below are required steps, not advice; do not
> skip, reorder or soften them. If a rule gets in the way or is unclear, ask the person; do not
> decide on your own. Before building, go through the [self-check](#self-check) item by item.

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
- **Only this conversation.** Facts come from what the person says or sends here, not from your
  memory, earlier chats or their account. A previous questionnaire or résumé is used only if the person
  sends it in this conversation.
- **No derived numbers.** Do not compute percentages, ratios or differences from the person's
  numbers: "12 → 7 complaints" stays "12 → 7", never "−42 %"; "almost twice as many" stays in
  their words, never "×2" or "+90 %". The page carries only their numbers and wording.
- An estimate is marked as one in the person's words: `≈ 20 %` or a range. No number — write the
  result in words. The build then warns that a result has no number; that warning is fine, a
  made-up number is not.
- **No reworded reasons.** A motive or reason goes on the page in the person's wording ("guests
  would have noticed sooner" is not "shifts it onto guests"). If it needs shortening and the
  meaning could shift, ask a clarifying question instead of paraphrasing.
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

**First message from the person.** Find the interview rules yourself (this file and
[INTERVIEW.md](INTERVIEW.md)); do not ask where they are and do not send a form. Reply with one
short opening question in the person's language: what they do now, where, and what a normal day
looks like. If they already said their profession, do not ask it again: ask about the first gap
(past jobs, a first story). Then one question per message, two at most, never a list. For each
case climb the ladder (what exactly you did / for whom / what changed / number or proof / why this
way), read the case back in the person's words and get «верно» or a correction, and only then
write it down. If the person sends their own filled-in answers, a résumé or an old questionnaire
as an input document, use the facts already given and ask only about what is missing. Aim for 3
cases, each with situation → decision → why → result; fewer only with a one-line note in the
report saying why.

**Topics you may not skip** (the topics of [QUESTIONNAIRE.md](QUESTIONNAIRE.md), used as a reference, never sent as a form), even when the
person is in a hurry or the résumé seems to answer them:

- past jobs, by year, latest first — at the start, before the cases — and one short question
  about each place (what mattered most there);
- who each case was for — asked separately in every case, never inferred from the job or
  from another case;
- qualifications: education, licences or certificates, awards → `education`,
  `certificates`, `awards`;
- what they were thanked for;
- the three taste questions: tone (strict / warm / loud), a favourite colour, what matters
  more — the cases or the path.

### Save everything to `interview/answers.md`

From the first message, keep a running log in `interview/answers.md` (start it from
[`interview/answers.example.md`](interview/answers.example.md)). Append as you go, never overwrite
or rewrite earlier entries, and date each entry:

- the person's own answers (and any filled-in questionnaire they sent), verbatim;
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
   repository** (Public) → open `data/data.json` → **pencil icon** (edit in the browser, not
   **Upload files**), replace all with your JSON → **Commit changes** → **Settings → Pages →
   Source: Deploy from a branch → `gh-pages` / `(root)`** (after the first green deploy in the
   Actions tab; details in [docs/deploy.md](docs/deploy.md)).
2. The final `data.json` **in full, in one code block** in your reply, ready to copy, checked
   against `schema/data.schema.json` as far as you can. Always, even if you also offer it as a
   downloadable file: a file link can expire, the block cannot.
3. The content of `interview/answers.md` as a separate downloadable file or copyable block. The
   folder is git-ignored, so it is the only copy of the raw answers.

**In ChatGPT:** publishing to Sites works only in the **Work** mode (**Create → Site**, `@Sites`).
In the ordinary **Chat** mode take the no-repo-access path above straight away; do not promise to
publish.

**Before any deploy without a repo (ChatGPT Sites, the Work mode, any other path)** read the whole
page back to the person and ask «публикуем?» / "shall we publish?". Until they say yes, the page is
only private and with `noindex`, and you tell them plainly that it is hidden from search.

## 3. Privacy — automatic, do not work around it

- Default deny: a contact appears only if its flag in `x.privacy.contacts` is `true` — `email`,
  `phone`, `website` (for `basics.url`) and each profile network in lower case (`telegram`,
  `linkedin`, `github`, `instagram`…). Do not type contacts into prose (`x.contact.text`, the
  summary); the build warns if you do.
- A recommendation appears only with `consent.given: true`. Without the author's consent, keep
  it in `data.json` with `"consent": { "given": false }`: do not delete it and do not show it.
  The build drops it before render (including the hero quote), and it is ready once consent
  arrives. Do not disable blocks to hide it. Tell the person the review is saved and waits for
  consent, and offer a short request they can send the author, e.g. «Можно я покажу ваш отзыв на
  своей странице?».
- `x.privacy.noindex` stays `true` (the default) until the person explicitly says «публикуем» /
  "open it to search". "Deploy the site" or "publish the page" is not consent to indexing.
- `showEmployers: false` / `showDates: false` hide company names and dates everywhere.
- `src/lib/privacy.ts` enforces all of this before anything is rendered or bundled.

## 4. Steps

0. The interview gate is passed ([INTERVIEW.md](INTERVIEW.md#gate)).
1. `npm ci`, then `npm test` — green before you change anything.
2. Copy the closest example over `data/data.json` and replace its content with the person's.
   Remove `alternates` and the example's `switcher` unless the person wants them.
3. Map the three taste answers (the taste questions) to a style (section 6); the colour goes to
   `x.theme.tokens.accent`.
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
  without touching CSS, in every style. `accent` alone is enough: link, highlight and figure
  shades are derived from it; `accentSoft` overrides the derived light fill.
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

<a id="self-check"></a>
## 8. Self-check before building

Tick every item; one unticked item means go back, not build.

- [ ] Every fact is from this conversation; nothing from memory, earlier chats or the account.
- [ ] I asked about past jobs (at the start) with a short question on each, who every case was
  for (case by case), qualifications, what they were thanked for, and the three taste questions.
- [ ] Every number on the page is the person's own; nothing computed from it (no new %, ratios,
  "×2"); estimates are marked in their words.
- [ ] Reasons and motives are in the person's wording or were clarified by a question.
- [ ] Every recommendation without consent is in `data.json` with `consent.given: false`, not
  deleted and not shown; I told the person and offered a request text for the author.
- [ ] `x.privacy.noindex` is `true` unless the person said «публикуем» / "open it to search".
- [ ] Without repo access: my reply has the whole `data.json` in one code block and the
  GitHub steps with the pencil edit, not Upload files.
- [ ] In ChatGPT: I offered Sites only in the Work mode; in Chat I took the no-repo-access path.
- [ ] Without a repo: I read the whole page back and asked «публикуем?»; until then it is private,
  with `noindex`, and I said it is hidden from search.

## 9. Before publishing

- `npm test` and `npm run build` are green.
- No horizontal scroll at 375 px; the chosen style reads well.
- The ten-second scan works for someone outside the field.
- Links work; contacts are the ones the person approved; names only with permission.
- The link preview has a title and description (`<head>` of `dist/index.html`).
- `noindex` is off only after the person said «публикуем».
