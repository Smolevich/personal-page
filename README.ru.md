🇬🇧 [English version → README.md](README.md)

# personal-page

> **Дать любому — из IT и не только — собрать свой опыт максимально ёмко, правдиво и визуально
> понятно: и самому, и другим.**

Каркас персональной страницы человека — из IT и не только.

| Чертёж | Редакция |
|---|---|
| ![Чертёж: светлая, изометрия](docs/img/look-blueprint.png) | ![Редакция: засечки, рисованные схемы](docs/img/look-editorial.png) |
| **Пульт** | **Плакат** |
| ![Пульт: тёмная панель с главной цифрой](docs/img/look-console.png) | ![Плакат: карточки, путь цветными полосами](docs/img/look-poster.png) |

Один и тот же человек в четырёх стилях: `?style=blueprint|editorial|console|poster` на демо.
Ещё темы, в том числе от сообщества, — в
[галерее тем](https://smolevich.github.io/personal-page/gallery.html); как добавить свою —
[CONTRIBUTING.ru.md](CONTRIBUTING.ru.md).
Стиль сочетает палитру и пару шрифтов, манеру схем (изометрия, плоская, набросок,
геометрическая), главный экран (машина, портрет, большая цифра, лента времени) и компоновку
(классика, редакция, панель, карточки); каждую ось можно задать отдельно в `x.theme`.

**Демо:** https://smolevich.github.io/personal-page/ — енот Ролло Полоскун, техлид;
[второй пример](https://smolevich.github.io/personal-page/examples/chef/) — барсучиха Марфа,
шеф-повар. Персонажи и все факты выдуманы.

Открытый шаблон личной страницы: один файл `data/data.json` на входе, готовая статическая
страница на выходе. Кейсы в формате «ситуация → решение → почему так → результат», схемы,
рекомендации, путь и стек — всё описано данными. Страница приходит готовым HTML: её видит
поиск, а Telegram и LinkedIn рисуют превью.

Шаблон сделан под агентов (Claude Code и подобных): каждый блок страницы перечислен в
[`blocks.json`](blocks.json) — зачем он, когда уместен, какие у него параметры и пример. Агент
выбирает блоки по каталогу, не читая код. Как работать агенту — [`AGENT.md`](AGENT.md).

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

## Как это работает

```mermaid
flowchart TD
    A["data/data.json<br/>(единственный файл, который вы правите)"] --> B["Интервью с агентом<br/>INTERVIEW.md, AGENT.md"]
    B --> A
    A --> C["Проверка + приватность<br/>схема, согласия, флаги контактов"]
    C -->|"ошибка называет поле"| B
    C --> D["Сборка: npm run build<br/>готовый статический HTML в dist/"]
    D --> E["GitHub Pages<br/>публичный репозиторий, минимальный путь"]
    D --> F["Cloudflare Pages<br/>приватный репозиторий"]
    D --> G["Docker на своём сервере<br/>nginx + Cloudflare Tunnel"]
    E --> H(["Посетители"])
    F --> I["По желанию: Cloudflare перед сайтом"]
    G --> I
    E -.->|"по желанию, нужен домен на Cloudflare"| I
    I --> J["Access: закрытая страница<br/>Аналитика: визиты, ИИ-боты<br/>Свой домен, кэш"]
    J --> H
```

Надёжный путь к живой странице: `data.json` → проверка → сборка → GitHub Pages. Всё справа от
сборки — выбор; блок Cloudflare не обязателен никогда. Зачем нужна каждая часть и когда её
пропустить: [Когда что нужно](#когда-что-нужно). Зачем Cloudflare перед сайтом и как не выдать
настоящий адрес сервера: [Почему именно такая связка](#почему-именно-такая-связка).

## Как сделать свою страницу

1. Нажмите **Use this template** → создайте свой репозиторий. Если данные не должны быть
   публичными — сделайте репозиторий приватным и публикуйте через Cloudflare Pages
   (бесплатный GitHub Pages требует публичный репозиторий, а с ним и ваш `data.json`).
2. Замените `data/data.json` своими данными — для обычной страницы это единственный файл,
   который нужно менять. Начните с ближайшего примера в `data/examples/`. Проще всего —
   отдать агенту резюме и этот репозиторий и попросить «заполни data.json по AGENT.md»: он
   расспросит вас по [INTERVIEW.md](INTERVIEW.md) на вашем языке, по одному вопросу (минут 20–30,
   можно голосом), и ничего не соберёт, пока вы не подтвердите кейсы, чтобы вы не преуменьшили
   свой опыт.
   Начните с анкеты [QUESTIONNAIRE.ru.md](QUESTIONNAIRE.ru.md): заполните её сами за 15–20 минут, потом агент задаст только уточнения.
   У ассистента нет доступа к репозиторию (ChatGPT или Claude в браузере)? Он не может сам создать
   репозиторий и включить Pages и должен прямо это сказать. Он выдаёт готовый `data.json` одним
   блоком, а свои заметки интервью (`interview/answers.md`) — файлом или блоком, чтобы вы их
   сохранили. От вас три шага: **Use this template → Create repository**; на GitHub открыть
   `data/data.json`, вставить, **Commit**; **Settings → Pages → `gh-pages` / root**. Подробности:
   [docs/deploy.md](docs/deploy.md).
3. Положите фото в `public/character/` и укажите путь в `basics.image`.
4. Проверьте локально (ниже) и опубликуйте по [docs/deploy.md](docs/deploy.md): GitHub Pages,
   Cloudflare Pages со своим доменом, свой сервер через Cloudflare Tunnel или локально в Docker.

## Когда что нужно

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

## Почему именно такая связка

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

## Как устроен `data.json`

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

## Локально

```sh
npm ci
npm test
npm run dev        # http://localhost:5173/personal-page/
npm run build      # dist/ — готовый статический сайт
```

Для своего домена соберите с корнем: `BASE_PATH=/ npm run build`. Другой файл данных —
`DATA_PATH=path/to/data.json npm run build`.

## Лицензия

MIT. Набор изометрических фигур в `src/figures/iso/` включён под собственной MIT-лицензией —
см. [`THIRD_PARTY.md`](THIRD_PARTY.md).
