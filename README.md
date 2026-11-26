# Nihon in Numbers — Japan's National Statistics

[![best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/quintana111/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/quintana111/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A static, fully offline national statistics site for **Japan** — 123.9 million
people, a $4.03 trillion economy, 47 prefectures, and the oldest population on
Earth. Six sections, each reached by a link: Overview, Population &
Demographics, Economy, Prefectures explorer, Health & Education, and
Environment & Energy. Charts are hand-built inline SVG from the data (no
library, no network); every figure is real, with its year and source shown
beside it — Statistics Bureau of Japan, IMF, World Bank, OECD, MHLW, METI.

The Prefectures explorer covers all 47 prefectures with search, region
filter, and sortable columns (population, area, density, capital). Population
and Economy views have metric toggles (total population vs. age structure;
nominal GDP vs. trade). The layout is responsive down to a 390 px phone.

## Run

```sh
# Serve app/ locally
python3 -m http.server 8123 --directory app
# then open http://localhost:8123/

# Hand the entry in (writes dossier.json; deterministic — two runs are byte-identical)
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — single-page shell, hash-routed sections
- `app/data.js` — all statistics (prefectures, population & GDP series, age structure, energy mix)
- `app/charts.js` — small SVG bar/line/donut builders
- `app/views.js` — one render function per section
- `app/main.js` — hash router
- `app/style.css` — the whole design
- `main.ts` — copies `app/` + `screenshots/` to the output dir and writes `dossier.json`
- `vendor/makefun-frontend.ts` — make.fun dossier library, unchanged from the kit
- `screenshots/` — four real renders (desktop overview, desktop prefectures, phone overview, desktop population)
