🇷🇺 [Русская версия → README.ru.md](README.ru.md)

# personal-page

> **Give anyone, in IT or not, a way to lay out their experience as compactly, truthfully and
> clearly as possible, for themselves and for others.**

A personal-page framework for anyone, in IT or not.

**What you get:** a portfolio page with cases (situation → decision → why → result), a career path
and a stack, all generated from one file, `data/data.json`. No code to write.

**[Live demo](https://smolevich.github.io/personal-page/)** · [second example](https://smolevich.github.io/personal-page/examples/chef/) · **[Use this template](https://github.com/Smolevich/personal-page/generate)**

Three steps to your own page:

1. **Use this template** and create your repository.
2. Replace `data/data.json` with your data (or let an agent interview you: [INTERVIEW.md](INTERVIEW.md)).
3. Turn on **Settings → Pages → `gh-pages` / root**. The page is live in a couple of minutes.

| Blueprint | Editorial |
|---|---|
| ![Blueprint: light, isometric](docs/img/look-blueprint.png) | ![Editorial: serifs, hand-drawn diagrams](docs/img/look-editorial.png) |
| **Console** | **Poster** |
| ![Console: dark panel with one big number](docs/img/look-console.png) | ![Poster: cards, the career path in coloured bands](docs/img/look-poster.png) |

The same person in four looks: `?style=blueprint|editorial|console|poster` on the demo. More
themes, including ones from the community, are in the
[theme gallery](https://smolevich.github.io/personal-page/gallery.html); how to add your own —
[CONTRIBUTING.md](CONTRIBUTING.md). A style
combines a palette with its font pair, a figure style (isometric, flat, sketch, geometric), a
hero (machine, portrait, big number, timeline) and a layout (classic, editorial, dashboard,
cards); each axis can be set on its own in `x.theme`.

**Demo:** https://smolevich.github.io/personal-page/ — Rollo Poloskun the raccoon, a tech lead;
[a second example](https://smolevich.github.io/personal-page/examples/chef/) — Marfa the
badger, a head chef. The characters and all facts are made up.

An open template for a personal page: one `data/data.json` in, a prerendered static page out.
Cases as situation → decision → why this decision → result, figures, recommendations, career
path and stack, all driven by data. The page ships as finished HTML, so search engines and
link previews read it.

Built for agents (Claude Code and the like): every block is listed in
[`blocks.json`](blocks.json) with its purpose, when to use it, a props schema and an example,
so an agent can compose a page without reading the code. Agent instructions:
[`AGENT.md`](AGENT.md).

## Why a template if an agent can build a site in 5 minutes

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

## How it works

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
when to skip it: [When you need what](#when-you-need-what). Why Cloudflare in front, and how to
keep the origin hidden: [Why this stack](#why-this-stack).

## Make your own

1. Click **Use this template** and create your own repository. If the data should not be
   public, make the repo private and publish through Cloudflare Pages (GitHub Pages on a free
   plan needs a public repo, and with it your `data.json`).
2. Replace `data/data.json` with your data, the only file a basic page needs. Start from the
   closest example in `data/examples/`. The easiest way: hand your résumé and this repo to
   your agent and ask it to "fill `data.json` following `AGENT.md`"; it interviews you with
   [INTERVIEW.md](INTERVIEW.md), in your language, one question at a time (about 20–30 minutes,
   voice answers are fine), and builds nothing until you have confirmed your cases, so you do
   not undersell yourself.
   Start with the questionnaire [QUESTIONNAIRE.md](QUESTIONNAIRE.md): fill it in yourself in 15–20 minutes, then the agent asks only follow-ups.
   Paste this into ChatGPT or Claude as your first message:
   ```text
   Work strictly by AGENT.md from this repository, step by step, skipping nothing and inventing nothing: https://github.com/Smolevich/personal-page/blob/main/AGENT.md
   ```
   No repo access for your assistant (ChatGPT or Claude in the browser)? It cannot create the
   repository or turn on Pages, and it should say so. It gives you the whole `data.json` in one
   code block (even if it also offers a file) and its interview notes (`interview/answers.md`) as
   a file or block to keep. You do three things: **Use this template → Create repository**; open
   `data/data.json` on GitHub, click the pencil (not **Upload files**), paste, **Commit**;
   **Settings → Pages → `gh-pages` / root**. Details: [docs/deploy.md](docs/deploy.md). In
   ChatGPT, publishing to Sites works only in the **Work** mode (**Create → Site**); in **Chat**
   use the GitHub path.
   Your page stays hidden from search (`noindex`) until you tell the assistant "open it to
   search"; deploying it is not that.
3. Put your photo in `public/character/` and set the path in `basics.image`.
4. Check locally (below) and publish with [docs/deploy.md](docs/deploy.md): GitHub Pages,
   Cloudflare Pages with your own domain, your own server behind Cloudflare Tunnel, or locally
   with Docker.

## When you need what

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

## Why this stack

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

## How `data.json` is structured

It is a [JSON Resume](https://jsonresume.org/schema) document (`basics`, `work`, …) plus
template fields under `x`:

| Field | What it is |
|---|---|
| `x.page.blocks` | the page top to bottom: `{ "type": "cases", "props": {…}, "enabled": true }` |
| `x.hero` | subtitle, the pitch line (`**bold**` is highlighted), 4 numbers with sparklines, a figure |
| `x.cases` | cases: client, situation, decision, why this decision (rejected options), result, numbers, figure |
| `x.recommendations` | recommendations; they reach the page only with `consent.given: true` |
| `x.stack` | the stack by group, with company marks |
| `x.privacy` | contacts are shown only by flag; `noindex` is on by default |
| `x.theme` | the page style (`blueprint`, `editorial`, `console`, `poster`), optionally single axes and your own colours |

The full schema is [`schema/data.schema.json`](schema/data.schema.json); blocks and their props
are in [`blocks.json`](blocks.json). The build validates the file and fails with a readable
error.

## Run locally

```sh
npm ci
npm test
npm run dev        # http://localhost:5173/personal-page/
npm run build      # dist/ — the finished static site
```

For your own domain build with a root path: `BASE_PATH=/ npm run build`. A different data
file: `DATA_PATH=path/to/data.json npm run build`.

## License

MIT. The isometric figure kit in `src/figures/iso/` is vendored under its own MIT license —
see [`THIRD_PARTY.md`](THIRD_PARTY.md).
