# Joel Gashaw: portfolio

Personal portfolio site at **https://joelgashaw.vercel.app** (also served at
https://jtech1256.github.io). Plain HTML, CSS and vanilla JavaScript in one file, with
no framework and no build step. See [CHANGELOG.md](CHANGELOG.md) for the full history
of changes.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: markup, styles and scripts. The photo is embedded in the page. |
| `Joel_Gashaw_Resume.pdf` | Resume, linked from the Resume button. |
| `calculus-teaches-computers-to-learn.pdf` | Paper linked from the Writing section. |
| `united.json` | Manchester United's latest final result, kept up to date by a GitHub Action. |
| `scripts/update-united.mjs` | Script that fetches United's final scores and writes `united.json`. |
| `.github/workflows/united.yml` | Runs that script every 3 hours. |
| `og-image.jpg` | 1200×630 share image for link previews. |
| `robots.txt`, `sitemap.xml` | Tell search engines what to index. |
| `vercel.json` | Vercel settings (clean URLs and basic security headers). |

## Features

- **Startup intro:** the name decrypts, then the page opens along a blue line. It
  plays once per visit and can be skipped or replayed.
- **Light and dark mode:** light by default, and the visitor's pick is remembered.
- **Class year:** advances automatically every August until graduation in May 2030.
- **Easter eggs:** hover the name for days since United last won. Type `ggmu` for
  United red with confetti or rain. Type `hokies` for Virginia Tech colors.
- **Visit audit:** a panel showing what any website can see about a visitor. Nothing
  is sent anywhere.

## Manchester United tracker

`united.json` holds United's latest final result and the date of their last win. The
"Update United results" GitHub Action refreshes it every 3 hours from ESPN's public
feeds (Premier League, Champions League, Europa League, FA Cup and League Cup). Only
matches marked final are counted, and live and postponed games are ignored. If the
feed fails, the file is left as it was. Run it any time from the Actions tab with
"Run workflow". Its commits appear as `united-bot`.

## Hosting

- **Vercel:** imported from this repo with Framework Preset "Other" and no build
  command. Every push to `main` redeploys.
- **GitHub Pages:** publishes from `main`.
- The canonical URL in `index.html` points search engines at the Vercel address.
