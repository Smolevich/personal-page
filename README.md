# personal-page

> **Дать любому — из IT и не только — собрать свой опыт максимально ёмко, правдиво и визуально
> понятно: и самому, и другим.**
>
> *Give anyone, in IT or not, a way to lay out their experience as compactly, truthfully and
> clearly as possible, for themselves and for others.*

Каркас персональной страницы человека — из IT и не только. A personal-page framework for
anyone, in IT or not.

| Чертёж | Редакция |
|---|---|
| ![Чертёж: светлая, изометрия](docs/img/look-blueprint.png) | ![Редакция: засечки, рисованные схемы](docs/img/look-editorial.png) |
| **Пульт** | **Плакат** |
| ![Пульт: тёмная панель с главной цифрой](docs/img/look-console.png) | ![Плакат: карточки, путь цветными полосами](docs/img/look-poster.png) |

Один и тот же человек в четырёх стилях: `?style=blueprint|editorial|console|poster` на демо.

**Демо:** https://smolevich.github.io/personal-page/ — енот Ролло Полоскун, техлид;
[второй пример](https://smolevich.github.io/personal-page/examples/chef/) — барсучиха Марфа,
шеф-повар. Персонажи и все факты выдуманы.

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
2. Замените `data/data.json` своими данными — для обычной страницы это единственный файл,
   который нужно менять. Начните с ближайшего примера в `data/examples/`. Проще всего —
   отдать агенту резюме и этот репозиторий и попросить «заполни data.json по AGENT.md»: он
   расспросит вас по [INTERVIEW.md](INTERVIEW.md), чтобы вы не преуменьшили свой опыт.
3. Положите фото в `public/character/` и укажите путь в `basics.image`.
4. Проверьте локально (ниже) и опубликуйте по [docs/deploy.md](docs/deploy.md): GitHub Pages,
   Cloudflare Pages со своим доменом, свой сервер через Cloudflare Tunnel или локально в Docker.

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
| `x.theme` | стиль страницы (`blueprint`, `editorial`, `console`, `poster`), при желании — отдельные оси и свои цвета |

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

Same person, four looks: `?style=blueprint|editorial|console|poster` on the demo. A style
combines a palette with its font pair, a figure style (isometric, flat, sketch, geometric), a
hero (machine, portrait, big number, timeline) and a layout (classic, editorial, dashboard,
cards); each axis can be set on its own in `x.theme`.

An open template for a personal page: one `data/data.json` in, a prerendered static page
out. Cases as situation → decision → why this decision → result, figures, recommendations,
career path and stack, all driven by data. The page ships as finished HTML, so search engines
and link previews read it.

Built for agents: every block is listed in [`blocks.json`](blocks.json) with its purpose,
when to use it, a props schema and an example, so an agent can compose a page without reading
the code. Agent instructions: [`AGENT.md`](AGENT.md).

**Make your own:** click **Use this template** and replace `data/data.json`, the only file a
basic page needs, starting from the closest example in `data/examples/` (or hand your résumé and
this repo to your agent and ask it to fill `data.json` following `AGENT.md`; it interviews you
with [INTERVIEW.md](INTERVIEW.md) so you do not undersell yourself), put your photo
in `public/character/`, then run `npm ci && npm test && npm run dev`. Keep the repo private and
deploy to Cloudflare Pages if your data should not be public; GitHub Pages on a free plan needs
a public repo.

Publish: [docs/deploy.md](docs/deploy.md) — GitHub Pages, Cloudflare Pages with your own
domain, your own server behind Cloudflare Tunnel, or locally with Docker.

`data.json` is a [JSON Resume](https://jsonresume.org/schema) document plus template fields
under `x`; the schema is [`schema/data.schema.json`](schema/data.schema.json). The build
validates it and fails with a readable error.

## License

MIT. The isometric figure kit in `src/figures/iso/` is vendored under its own MIT license —
see [`THIRD_PARTY.md`](THIRD_PARTY.md).
