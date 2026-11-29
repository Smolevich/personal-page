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

## Зачем шаблон, если агент сделает сайт за 5 минут

Сайт агент действительно сделает быстро. Шаблон нужен не для страницы, а для того, что в неё
кладётся и как её находят.

1. **Видимость, а не просто страница.** Если сайт — часть личного бренда при поиске работы,
   важно, чтобы вас находили и цитировали ИИ-ассистенты (ChatGPT, Claude, Perplexity) и поиск.
   Что уже есть: страница приходит готовым HTML, а не пустым скриптом
   ([`scripts/prerender.mjs`](scripts/prerender.mjs)); заголовок, описание и превью для
   соцсетей собираются из данных ([`src/lib/head.ts`](src/lib/head.ts)); индексацию включает
   флаг `x.privacy.noindex` ([docs/deploy.md](docs/deploy.md)); сколько людей и ИИ-ботов читает
   страницу, видно в Cloudflare ([таблица ниже](#когда-что-нужно)). **Есть и собирается из
   данных при сборке** ([`src/lib/geo.ts`](src/lib/geo.ts)): [`llms.txt`](https://smolevich.github.io/personal-page/llms.txt),
   разметка JSON-LD `ProfilePage` + `Person` в `<head>` и копия страницы в markdown
   ([`index.md`](https://smolevich.github.io/personal-page/index.md)). Скрытые контакты, работодатели,
   отключённые блоки и рекомендации без согласия туда не попадают; при `x.privacy.noindex`
   (по умолчанию включён) этих файлов и разметки нет. Чтобы ссылки были абсолютными, собирайте с
   `SITE_URL=https://ваш-домен`.
2. **Важнее всего это вне IT.** Строителя, мастера, дизайнера всё чаще ищут, спросив ChatGPT.
   В IT это помогает в основном тем, у кого действительно редкая экспертиза.
3. **Самопрезентация.** Интервью оцифровывает ваш опыт один раз. На каждом собеседовании не
   нужно импровизировать: вы приходите с уже записанными сильными кейсами.
4. **Кейсы, которые вы недооцениваете.** Интервью ([INTERVIEW.md](INTERVIEW.md)) вытаскивает то,
   что кажется мелочью. Каждый кейс уникален и стоит рассказа; шаблон помогает сделать его
   настолько сильным, насколько он честно есть.
5. **Честность.** Не выдумывайте опыт: заявленный навык, которого нет, придётся быстро
   выучить. Поэтому у кейсов есть поле `source`, а у страницы `x.sources`, откуда взят факт
   ([AGENT.md](AGENT.md)). Разметка «подтверждено» и «со слов человека» **в планах**.

### Why a template if an agent can build a site in 5 minutes

An agent will build the page fast. The template is not about the page; it is about what goes
into it and how people find it.

1. **Visibility, not just a page.** If the site is part of your personal brand while job
   hunting, what matters is being findable and quotable by AI assistants (ChatGPT, Claude,
   Perplexity) and search. Already shipped: the page is prerendered HTML, not an empty script
   ([`scripts/prerender.mjs`](scripts/prerender.mjs)); title, description and link previews are
   built from the data ([`src/lib/head.ts`](src/lib/head.ts)); indexing is switched on with
   `x.privacy.noindex` ([docs/deploy.md](docs/deploy.md)); Cloudflare shows how many people and
   AI bots read the page ([table below](#when-you-need-what)). **Also shipped, generated from
   the data at build time** ([`src/lib/geo.ts`](src/lib/geo.ts)): [`llms.txt`](https://smolevich.github.io/personal-page/llms.txt),
   JSON-LD `ProfilePage` + `Person` markup in the `<head>`, and a markdown copy of the page
   ([`index.md`](https://smolevich.github.io/personal-page/index.md)). Hidden contacts, employers,
   disabled blocks and recommendations without consent never reach them; with `x.privacy.noindex`
   (on by default) neither the files nor the markup are produced. For absolute links build with
   `SITE_URL=https://your-domain`.
2. **It matters most outside IT.** People look up builders, tradespeople and designers by asking
   ChatGPT. In IT it mostly helps those with genuinely unique expertise.
3. **Self-presentation.** The interview digitizes your experience once. You do not improvise at
   every job interview: you walk in with your strongest cases already written up.
4. **Cases you undervalue.** The interview ([INTERVIEW.md](INTERVIEW.md)) pulls out what feels
   small. Every case is unique and worth telling; the template helps make each one as strong as
   it honestly is.
5. **Honesty.** Do not invent experience: if you claim a skill you do not have, you will have to
   learn it fast. That is why cases carry a `source` field and the page has `x.sources`, where a
   fact came from ([AGENT.md](AGENT.md)). A "confirmed" vs "self-reported" status is **planned**.

## How it works / Как это работает

```mermaid
flowchart TD
    A["data/data.json<br/>(the only file you edit)"] --> B["Agent interview<br/>INTERVIEW.md, AGENT.md"]
    B --> A
    A --> C["Validation + privacy<br/>schema, consent, contact flags"]
    C -->|"error names the field"| B
    C --> D["Build: npm run build<br/>prerendered static HTML in dist/"]
    D --> E["GitHub Pages<br/>public repo, minimal path"]
    D --> F["Cloudflare Pages<br/>private repo"]
    D --> G["Docker on your own server<br/>nginx + Cloudflare Tunnel"]
    E --> H(["Visitors"])
    F --> I["Optional: Cloudflare in front"]
    G --> I
    E -.->|"optional, needs a domain on Cloudflare"| I
    I --> J["Access: closed page<br/>Analytics: visits, AI bots<br/>Own domain, cache"]
    J --> H
```

Solid path to a live page: `data.json` → check → build → GitHub Pages. Everything on the right
of the build step is a choice; the Cloudflare box is never required. Why each piece exists and
when to skip it: [Русский](#когда-что-нужно) · [English](#when-you-need-what). Why Cloudflare in front, and how to keep the origin hidden: [Русский](#почему-именно-такая-связка) · [English](#why-this-stack).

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

### Когда что нужно

Минимальный путь — **только GitHub Pages**: бесплатно, без Cloudflare, без домена. Всё остальное
добавляется, когда появляется причина.

| Что | Какую проблему решает | Когда можно пропустить | Цена |
|---|---|---|---|
| [GitHub Pages](https://docs.github.com/pages) | Бесплатный хостинг статической страницы на `<вы>.github.io/<репо>/`, публикация при каждом пуше | Нужен закрытый репозиторий или закрытая страница | Бесплатно; на бесплатном тарифе репозиторий публичный, значит и `data.json` публичный |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/) | Тот же хостинг, но репозиторий может быть **приватным**; свой домен подключается в панели | Данные не секретны и адрес `github.io` устраивает | Бесплатный тариф: 500 сборок в месяц ([лимиты](https://developers.cloudflare.com/pages/platform/limits/)) |
| [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) | Закрывает страницу входом по почте: видят только перечисленные люди (черновик до «публикуем», страница для одного рекрутёра) | Страница публичная | Бесплатный тариф Zero Trust есть, число мест смотрите на [странице цен](https://www.cloudflare.com/plans/zero-trust-services/) |
| [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) и [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/) | Сколько людей открыло страницу и какие ИИ-боты её читают (поиск ИИ, ИИ-ассистенты). Web Analytics работает и без проксирования через Cloudflare, ему нужен лишь небольшой скрипт; данные по ботам требуют, чтобы домен был на Cloudflare. Через API те же цифры можно забрать агентом ([GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/)) | Вам не важно, кто и сколько читает | Web Analytics бесплатен; AI Crawl Control доступен на всех тарифах |
| [Docker](https://docs.docker.com/get-started/) на своём сервере | Страница и данные остаются у вас; тот же образ (nginx) запускается и локально для проверки | Хватает GitHub Pages или Cloudflare Pages: сервер нужно обновлять и следить за ним самим | Цена вашего сервера. Cloudflare Tunnel ([Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/)) открывает его наружу без открытых портов |
| [Cloudflare перед любым хостом](https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/): правила WAF, [Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/), [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/free/) | Решает, кто видит сайт и как с ботами; настоящий адрес сервера не светится. Работает с любым хостом: GitHub Pages, Vercel, Netlify, свой сервер | Достаточно хостинга «как есть» | Бесплатный тариф: [5 пользовательских правил WAF](https://developers.cloudflare.com/waf/custom-rules/), Bot Fight Mode, Tunnel |
| Свой домен | Короткий постоянный адрес (`name.com`), который не меняется при переезде с одного хостинга на другой | Адрес `github.io` / `pages.dev` устраивает | Домен ≈ $10 в год (`.com` у регистратора, в том числе у Cloudflare по себестоимости); кэш и HTTPS Cloudflare даёт бесплатно, когда домен у него |

Что выбрать: открытая страница — GitHub Pages и всё. Закрытый репозиторий или своя почта на
домене — Cloudflare Pages. Хочется знать, кто читает, — домен на Cloudflare и Web Analytics.
Закрыть страницу для всех, кроме нескольких людей, — Access. Свой сервер нужен только если
данные не должны лежать у хостинга. Пошаговые инструкции — [docs/deploy.md](docs/deploy.md).

### Почему именно такая связка

Обязательна здесь только сборка в статику. Всё остальное — рекомендация, и у неё есть честные
альтернативы: [GitHub Pages](https://docs.github.com/pages),
[Vercel](https://vercel.com/docs) и [Netlify](https://docs.netlify.com/) тоже отлично
хостят такую страницу. Cloudflare перед сайтом даёт больше свободы, и вот чем:

- **Правила, даже на бесплатном тарифе.** Сеть Cloudflare одна из крупнейших и держит большой
  наплыв трафика. Пользовательские правила [WAF](https://developers.cloudflare.com/waf/custom-rules/)
  (на Free — 5 штук) и [Access](https://developers.cloudflare.com/cloudflare-one/policies/access/)
  решают, кто вообще видит сайт; [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/free/)
  усложняет жизнь ботам.
- **Аналитика аудитории.** [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/)
  (есть на всех тарифах) показывает, какие ИИ-сервисы читают страницу и как они соблюдают
  `robots.txt`; Cloudflare делит ИИ-ботов по поведению: поиск, агент, обучение
  ([классификация](https://developers.cloudflare.com/bots/concepts/bot/)).
- **Туннель к любому серверу.** [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/)
  сам открывает исходящее соединение к Cloudflare, поэтому серверу не нужен публичный IP и
  входящие порты: подойдёт Vercel-проект, Hetzner или домашняя коробка. Посетитель видит
  только Cloudflare.

```mermaid
flowchart LR
    V(["Посетитель"]) --> CF
    B(["ИИ-бот"]) --> CF
    subgraph CF["Cloudflare"]
        direction TB
        R["Правила: WAF, Access"]
        D["Распознавание ботов: verified bots, Web Bot Auth"]
        A["Аналитика: аудитория, ИИ-краулеры"]
    end
    CF -->|"туннель, только исходящее"| O["Сервер: Vercel, Hetzner, домашний"]
```

**Как Cloudflare узнаёт ИИ-ботов.** «Проверенный» бот проходит один из двух способов
([verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/)): его
запросы идут с адресов, которые Cloudflare может сверить, либо он подписывает каждый запрос
([Web Bot Auth](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/web-bot-auth/)).
Во втором случае бот хранит закрытый ключ Ed25519, публикует открытый на
`/.well-known/http-message-signatures-directory`, а в запрос кладёт заголовки `Signature`,
`Signature-Input` и `Signature-Agent` (HTTP Message Signatures); Cloudflare сверяет подпись с
опубликованным ключом. Честная оговорка: так опознаются только боты, которые назвались. Боты без
подписи и без известных адресов оцениваются вероятностно
([оценка бота](https://developers.cloudflare.com/bots/concepts/bot-detection-engines/): это
«предсказанная вероятность, что клиент — человек», и она со временем меняется), поэтому
идеально отличить человека от необъявленного бота нельзя, а Bot Fight Mode
[может задеть](https://developers.cloudflare.com/bots/get-started/free/) и честные API-клиенты.

**Не выдайте сервер сами.** Туннель скрывает адрес, только пока вы его не раскрыли
([источник](https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/)):

- в DNS и в его истории не осталось старой записи с настоящим IP (при переезде за Cloudflare
  смените IP сервера: старые записи остаются в открытых архивах); проверьте и TXT/SPF;
- почта не уходит с того же сервера: письма об ошибках доставки показывают его адрес;
- входящие порты закрыты, сервер принимает только соединение от `cloudflared`, прямой заход
  по IP не отвечает;
- заголовки ответа (`Server`, `X-Powered-By`, `Via`) не называют ни хостинг, ни версию:
  сам Cloudflare этого не требует, но так раскрывают платформу и помогают найти сервер;
- если вместо туннеля вы пускаете трафик по IP, разрешите только
  [адреса Cloudflare](https://www.cloudflare.com/ips/) и проверяйте секретный заголовок:
  одних адресов мало, их можно подделать.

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

### When you need what

The minimal path is **GitHub Pages only**: free, no Cloudflare, no domain. Add the rest when
there is a reason.

| Piece | Problem it solves | Skip it when | Cost |
|---|---|---|---|
| [GitHub Pages](https://docs.github.com/pages) | Free hosting of the static page at `<you>.github.io/<repo>/`, published on every push | You need a private repo or a closed page | Free; on a free plan the repo is public, so `data.json` is public too |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/) | The same hosting, but the repo can stay **private**; a custom domain is connected in the dashboard | The data is not secret and the `github.io` address is fine | Free plan: 500 builds a month ([limits](https://developers.cloudflare.com/pages/platform/limits/)) |
| [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) | Puts an email login in front of the page: only listed people get in (a draft before you go public, a page for one recruiter) | The page is public | A free Zero Trust plan exists; see the [pricing page](https://www.cloudflare.com/plans/zero-trust-services/) for the seat limit |
| [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) and [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/) | How many people open the page and which AI bots read it. Web Analytics works without proxying through Cloudflare (one small script); bot data needs the domain on Cloudflare. An agent can pull the same numbers through the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/) | You do not care who reads it | Web Analytics is free; AI Crawl Control is available on all plans |
| [Docker](https://docs.docker.com/get-started/) on your own server | The page and data stay with you; the same nginx image also runs locally to check the result | GitHub Pages or Cloudflare Pages is enough: a server needs updates and watching | The cost of your server. [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) exposes it without open ports |
| [Cloudflare in front of any host](https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/): WAF rules, [Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/), [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/free/) | Decides who sees the site and how bots are treated; the real server address stays out of sight. Works with any host: GitHub Pages, Vercel, Netlify, your own server | The host as it is is enough | Free plan: [5 custom WAF rules](https://developers.cloudflare.com/waf/custom-rules/), Bot Fight Mode, Tunnel |
| Custom domain | A short permanent address (`name.com`) that survives a move between hosts | The `github.io` / `pages.dev` address is fine | About $10 a year for a `.com` at a registrar (Cloudflare sells at cost); with the domain on Cloudflare, cache and HTTPS come free |

Choosing: a public page is GitHub Pages and nothing more. A private repo or email on your own
domain: Cloudflare Pages. Want to know who reads it: domain on Cloudflare plus Web Analytics.
Closed to everyone but a few people: Access. Your own server only if the data must not sit with
a host. Step by step: [docs/deploy.md](docs/deploy.md).

### Why this stack

Only the static build is required here. The rest is a recommendation, and it has fair
alternatives: [GitHub Pages](https://docs.github.com/pages), [Vercel](https://vercel.com/docs)
and [Netlify](https://docs.netlify.com/) host a page like this just as well. Cloudflare in front
adds flexibility:

- **Rules, even on the free plan.** Cloudflare runs one of the largest networks and absorbs big
  traffic spikes. [WAF custom rules](https://developers.cloudflare.com/waf/custom-rules/) (5 on
  Free) and [Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) decide
  who sees the site at all; [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/free/)
  makes life harder for bots.
- **Audience analytics.** [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/)
  (on every plan) shows which AI services read the page and whether they respect `robots.txt`;
  Cloudflare groups AI bots by behaviour: search, agent, training
  ([classification](https://developers.cloudflare.com/bots/concepts/bot/)).
- **A tunnel to any origin.** [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/)
  opens an outbound connection to Cloudflare itself, so the origin needs no public IP and no
  inbound ports: a Vercel project, Hetzner or a home box all work. Visitors only see
  Cloudflare.

```mermaid
flowchart LR
    V(["Visitor"]) --> CF
    B(["AI bot"]) --> CF
    subgraph CF["Cloudflare"]
        direction TB
        R["Rules: WAF, Access"]
        D["Bot detection: verified bots, Web Bot Auth"]
        A["Analytics: audience, AI crawlers"]
    end
    CF -->|"tunnel, outbound only"| O["Origin: Vercel, Hetzner, home box"]
```

**How Cloudflare recognises AI bots.** A verified bot passes one of two checks
([verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/)): its
requests come from IP addresses Cloudflare can validate, or it signs every request
([Web Bot Auth](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/web-bot-auth/)).
In the second case the bot keeps an Ed25519 private key, publishes the public key at
`/.well-known/http-message-signatures-directory`, and sends `Signature`, `Signature-Input` and
`Signature-Agent` headers (HTTP Message Signatures); Cloudflare checks the signature against the
published key. An honest caveat: this identifies only bots that declare themselves. Everything
else is scored probabilistically
([bot score](https://developers.cloudflare.com/bots/concepts/bot-detection-engines/) is "the
predicted probability that a client is human", and it shifts as the model learns), so humans
and undeclared bots cannot be told apart perfectly, and Bot Fight Mode
[may challenge](https://developers.cloudflare.com/bots/get-started/free/) legitimate API
clients too.

**Do not leak the origin yourself.** A tunnel hides the address only while you do not reveal it
([source](https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/)):

- no old DNS record with the real IP remains, nor in DNS history (after moving behind
  Cloudflare, change the server IP: old records live on in public archives); audit TXT/SPF too;
- mail does not go out from the same server: bounce messages show its address;
- inbound ports are closed, the origin accepts only the `cloudflared` connection, and a direct
  hit on the IP gets no answer;
- response headers (`Server`, `X-Powered-By`, `Via`) name neither the platform nor a version:
  Cloudflare does not require this, but they give away the stack and help find the server;
- if you route by IP instead of a tunnel, allow only
  [Cloudflare ranges](https://www.cloudflare.com/ips/) and check a secret header: addresses
  alone can be spoofed.

`data.json` is a [JSON Resume](https://jsonresume.org/schema) document plus template fields
under `x`; the schema is [`schema/data.schema.json`](schema/data.schema.json). The build
validates it and fails with a readable error.

## License

MIT. The isometric figure kit in `src/figures/iso/` is vendored under its own MIT license —
see [`THIRD_PARTY.md`](THIRD_PARTY.md).
