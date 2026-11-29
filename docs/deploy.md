# Deploy — publish your page

Four ways, from the simplest. Pick one; each takes 5–15 minutes.

| | Cost | Your data | Own domain | Needs |
|---|---|---|---|---|
| [A. GitHub Pages](#a-github-pages) | free | public repo, public data | optional | a GitHub account |
| [B. Cloudflare Pages](#b-cloudflare-pages--your-domain) | free (+ domain ≈ $10/year) | private repo | yes | GitHub + Cloudflare accounts |
| [C. Own server + Cloudflare Tunnel](#c-own-server--cloudflare-tunnel) | your server | stays on your server | yes | Docker, Cloudflare account |
| [D. Locally](#d-locally) | free | your machine | — | Node 24 or Docker |

The picture of the whole pipeline and a table of what each piece is for (and what you can
skip) is in the [README](../README.md#how-it-works--как-это-работает); the minimal path is A alone.

Before any of them: `data/data.json` is yours, `npm test && npm run build` are green, and
`x.privacy.noindex` is `false` only if you want search engines to find the page.

## A. GitHub Pages

The page goes to `https://<you>.github.io/<repo>/`. On a free plan the repository must be
public, and so is `data/data.json` in it.

1. On https://github.com/Smolevich/personal-page press **Use this template → Create a new
   repository**. Name it (it becomes part of the URL), choose **Public**, create.
2. Put your `data/data.json` in (edit on GitHub or push from your machine). Every push to
   `main` runs **CI** (tests + build); when it is green, **Deploy to GitHub Pages** publishes
   the site to the `gh-pages` branch. Watch both in the **Actions** tab.
3. One time only, after the first deploy has run: **Settings → Pages → Build and deployment →
   Source: Deploy from a branch → Branch: `gh-pages` / `(root)` → Save.**
   Same with the GitHub CLI: `gh api -X POST repos/<you>/<repo>/pages -f 'source[branch]=gh-pages' -f 'source[path]=/'`.
4. In about a minute the page is at `https://<you>.github.io/<repo>/`. Later pushes publish
   by themselves.

The sub-path comes from the repository name automatically (`BASE_PATH` in
`.github/workflows/deploy.yml`).

Custom domain on GitHub Pages: every deploy replaces the whole `gh-pages` branch, so a domain
typed only in Settings would be wiped. Instead:

1. Create `public/CNAME` containing just your domain, e.g. `me.example.com` (it ships in
   every build).
2. In `.github/workflows/deploy.yml` set `BASE_PATH: /` (both places).
3. At your DNS provider add a `CNAME` record `me` → `<you>.github.io`, then in Settings → Pages
   enter the same domain and tick **Enforce HTTPS** once the certificate is issued.

*Tested end-to-end:* a fresh repository created from the template, first push → CI → deploy →
Pages on → the page loaded with its assets.

## B. Cloudflare Pages + your domain

Why Cloudflare: free static hosting on a global CDN, HTTPS by itself, DNS in the same place,
and domains sold at cost (≈ $10/year for a `.com`). The repository can stay **private**.

1. Create your repository from the template as in A.1, but choose **Private**.
2. https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** → pick
   the repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `BASE_PATH` = `/` and `NODE_VERSION` = `24`
4. **Save and Deploy.** The page appears at `https://<project>.pages.dev/`; every push to
   `main` redeploys.
5. Own domain: **Custom domains → Set up a custom domain**. A domain bought in Cloudflare
   (Domain Registration → Register) is connected in one click; for a domain elsewhere,
   follow the DNS record Cloudflare shows.
6. Not ready to publish yet? **Zero Trust → Access → Applications → Add** for the domain with
   a policy "emails: you@example.com" — only you get in until you remove it.

In this setup the GitHub Pages workflow is not needed: disable it in **Actions → Deploy to
GitHub Pages → ⋯ → Disable workflow**.

*Tested:* the exact build (`BASE_PATH=/ npm run build`, output `dist`) served from a domain
root. The dashboard steps are written from Cloudflare's current UI and were not clicked
through for this guide.

## C. Own server + Cloudflare Tunnel

The page runs in Docker on your server; Cloudflare Tunnel connects it to your domain from the
inside, so no ports are open and no TLS certificates to manage.

1. On the server: `git clone <your repo> && cd <repo>`.
2. In Cloudflare: **Zero Trust → Networks → Tunnels → Create a tunnel → Cloudflared**, name
   it, copy the **token** from the install command (the long string after `--token`).
3. In the tunnel's **Public Hostname** tab add: your (sub)domain → Service `HTTP`, URL
   `web:80`.
4. Start it:

   ```sh
   TUNNEL_TOKEN=<token> docker compose --profile tunnel up -d --build
   ```

5. Update later: `git pull && TUNNEL_TOKEN=<token> docker compose --profile tunnel up -d --build`.

Try the tunnel without an account first — a temporary public URL that lives while the
container runs:

```sh
docker compose --profile quick-tunnel up --build
# the logs print https://<random>.trycloudflare.com
```

*Tested end-to-end:* `docker compose --profile quick-tunnel up` served the page through a
public `trycloudflare.com` URL. The named tunnel uses the same container with a token instead
of `--url`.

## D. Locally

```sh
npm ci
npm run dev            # http://localhost:5173/personal-page/, reloads on every change
```

Or the production build in Docker, exactly as on a server:

```sh
docker compose up --build    # http://localhost:8080
```

*Tested:* `docker compose up --build` → 200 at `http://localhost:8080`, hashed assets cached
for a year, the page itself revalidated on every visit.

## If something fails

| Symptom | Cause | Fix |
|---|---|---|
| Deploy workflow skipped | CI was red | open the CI run, fix the test or the data error it names |
| Build stops with `does not match the schema` | a field in `data/data.json` | the message names the field and the allowed values |
| Page loads without styles on GitHub Pages | built for the wrong sub-path | keep `BASE_PATH: /${{ github.event.repository.name }}/` in `deploy.yml` |
| Page loads without styles on Cloudflare / own server | `BASE_PATH` is not `/` | set `BASE_PATH=/` |
| 404 on `https://<you>.github.io/<repo>/` | Pages not switched on | step A.3 |
| `docker compose --profile tunnel` exits at once | no or wrong `TUNNEL_TOKEN` | copy the token again from the tunnel page |
