🇷🇺 [Русская версия → CONTRIBUTING.ru.md](CONTRIBUTING.ru.md)

# Contributing

The checks in [CLAUDE.md](CLAUDE.md) apply to every pull request: `npm test` and `npm run build`
pass, and the page is looked at at 375 and 1280 px. How code is written here:
[docs/conventions.md](docs/conventions.md).

## A theme of your own

A theme is one folder; nothing in `src/` changes.

```
themes/<name>/
  theme.json       required: name, label, author, palette, fonts, credits
  theme.css        optional: extra rules, every selector scoped to [data-theme-name="<name>"]
  screenshot.png   required: the demo person in your theme, 960×666, under 400 KB
```

- `theme.json` follows [themes/theme.schema.json](themes/theme.schema.json); the sample is
  [themes/paper/](themes/paper/). `palette.light` (and `palette.dark` for dark mode) set CSS
  variables from [src/theme/tokens.css](src/theme/tokens.css) without the `--`, on top of the
  built-in palette named in `base`. `figureStyle`, `hero` and `layout` are optional defaults.
- `author` is a handle or a project name; it is shown in the gallery.
- Try it: `npm run dev`, then open `http://localhost:5173/personal-page/?style=<name>`. A page
  uses it with `"x": { "theme": { "style": "<name>" } }` in `data.json`.
- The screenshot is the demo person (`data/examples/rollo.json`, the default demo) at
  960×666 in light mode, top of the page.
- `node scripts/check-themes.mjs` runs the same check as CI.

### Checklist for a theme pull request

- [ ] Readable on a phone: no horizontal scroll at 375 px.
- [ ] Text contrast is WCAG AA (4.5:1 for body text, 3:1 for large headings), in both modes.
- [ ] Light and dark: `palette.dark` is set, or the theme is deliberately light-only.
- [ ] Every font and image has an open licence; each one is in `credits` with its source.
- [ ] `screenshot.png` shows the demo person in this theme.
- [ ] No external scripts, trackers or remote resources; the only remote fonts allowed are
      Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`).
- [ ] `node scripts/check-themes.mjs`, `npm test` and `npm run build` pass.

All themes are listed in the [gallery](https://smolevich.github.io/personal-page/gallery.html).

## Your own visuals on your page

Photos and illustrations for a person's page go to `public/character/` (or a subfolder of
`public/`) and are referenced from `data.json`, e.g. `basics.image`. Rules:

- Only images you made yourself or have the right to publish; note the author and licence in
  `public/character/README.md` next to the file.
- No third-party logos (employers, clients, products) and no images scraped from the web.
- Keep images small (a photo under 300 KB); they ship with the page.

A theme may bring its own decorative images in its folder, referenced from `theme.css` with a
relative `url()`; they follow the same rules and go into `credits`.
