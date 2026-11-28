# personal-page

**Демо:** https://smolevich.github.io/personal-page/ — енот Ролло Полоскун, персонаж и все факты выдуманы.

[Русский](#русский) · [English](#english)

## Русский

Открытый шаблон личной страницы: один файл `data/data.json` на входе, готовая статическая
страница на выходе. Кейсы в формате «ситуация → решение → почему так → результат», схемы,
рекомендации, путь и стек — всё описано данными. Страница приходит готовым HTML: её видит
поиск, а Telegram и LinkedIn рисуют превью.

Шаблон сделан под агентов (Claude Code и подобных): каждый блок страницы перечислен в
[`blocks.json`](blocks.json) — зачем он, когда уместен, какие у него параметры и пример. Агент
выбирает блоки по каталогу, не читая код. Как работать агенту — [`AGENT.md`](AGENT.md).

### Как сделать свою страницу

1. Нажмите **Use this template** → создайте свой репозиторий. Если данные не должны быть
   публичными — сделайте репозиторий приватным и публикуйте через Cloudflare Pages
   (бесплатный GitHub Pages требует публичный репозиторий, а с ним и ваш `data.json`).
2. Замените `data/data.json` своими данными. Проще всего — отдать агенту резюме и этот
   репозиторий и попросить «заполни data.json по AGENT.md»: он задаст недостающие вопросы.
3. Положите фото в `public/character/` и укажите путь в `basics.image`.
4. Проверьте локально (ниже) и опубликуйте. GitHub Pages включается сам после первого
   зелёного CI на `main` (Settings → Pages → ветка `gh-pages`).

### Как устроен `data.json`

Это [JSON Resume](https://jsonresume.org/schema) (`basics`, `work`, …) плюс поля шаблона в `x`:

| Поле | Что это |
|---|---|
| `x.page.blocks` | страница сверху вниз: `{ "type": "cases", "props": {…}, "enabled": true }` |
| `x.hero` | подзаголовок, продающая фраза (`**жирное**` подсвечивается), 4 цифры с мини-графиками, схема |
| `x.cases` | кейсы: заказчик, ситуация, решение, почему так (отвергнутые варианты), результат, цифры, схема |
| `x.recommendations` | рекомендации; на страницу попадают только с `consent.given: true` |
| `x.stack` | стек по группам с отметками компаний |
| `x.privacy` | контакты показываются только по флагу; `noindex` по умолчанию включён |
| `x.theme` | `paper` / `night` / `bold`, переключатель тем, свои цвета и шрифты |

Полная схема — [`schema/data.schema.json`](schema/data.schema.json), блоки и их параметры —
[`blocks.json`](blocks.json). Сборка проверяет файл и падает с понятной ошибкой.

### Локально

```sh
npm ci
npm test
npm run dev        # http://localhost:5173/personal-page/
npm run build      # dist/ — готовый статический сайт
```

Для своего домена соберите с корнем: `BASE_PATH=/ npm run build`. Другой файл данных —
`DATA_PATH=path/to/data.json npm run build`.

## English

An open template for a personal page: one `data/data.json` in, a prerendered static page
out. Cases as situation → decision → why this decision → result, figures, recommendations,
career path and stack, all driven by data. The page ships as finished HTML, so search engines
and link previews read it.

Built for agents: every block is listed in [`blocks.json`](blocks.json) with its purpose,
when to use it, a props schema and an example, so an agent can compose a page without reading
the code. Agent instructions: [`AGENT.md`](AGENT.md).

**Make your own:** click **Use this template**, replace `data/data.json` (or hand your résumé
and this repo to your agent and ask it to fill `data.json` following `AGENT.md`), put your photo
in `public/character/`, then run `npm ci && npm test && npm run dev`. Keep the repo private and
deploy to Cloudflare Pages if your data should not be public; GitHub Pages on a free plan needs
a public repo.

`data.json` is a [JSON Resume](https://jsonresume.org/schema) document plus template fields
under `x`; the schema is [`schema/data.schema.json`](schema/data.schema.json). The build
validates it and fails with a readable error.

## License

MIT. The isometric figure kit in `src/figures/iso/` is vendored under its own MIT license —
see [`THIRD_PARTY.md`](THIRD_PARTY.md).
