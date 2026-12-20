# Joel Gashaw: portfolio

Personal portfolio site. Plain static HTML, no build step.

- `index.html`: the whole site (photo is embedded in the page)
- `calculus-teaches-computers-to-learn.pdf`: paper linked from the Writing section
- `vercel.json`: Vercel settings (clean URLs and basic security headers)

## Hosting

- GitHub Pages: https://jtech1256.github.io
- Vercel: import this repo, Framework Preset "Other", no build command, output directory left as the repo root.
  Every push to `main` redeploys automatically.

## Manchester United tracker

`united.json` holds United's latest final result and the date of their last win. The
"Update United results" GitHub Action refreshes it every 3 hours from ESPN's public
feeds (Premier League, Champions League, Europa League, FA Cup, League Cup). Only
matches marked final are counted; live and postponed games are ignored. If the feed
fails, the file is left as it was. Run it any time from the Actions tab with
"Run workflow".
