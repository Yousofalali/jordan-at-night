# Jordan at Night — 78 films from above

**Live catalogue: [yousofalali.github.io/jordan-at-night](https://yousofalali.github.io/jordan-at-night/)**

Seventy-eight finished, sound-on vertical films — one for each Jordanian town and district in the collection. About twenty-four seconds each, 1080 × 1920 at 60 fps, with original music, Arabic and English captions, and a small fact from the open map. Real satellite land. Real open-map lights. No cameras, no permits, no crew.

This repository is the public showcase: a playable catalogue of all 78 films, a 34.6-second trailer, the film list with hashes, and a sponsor & buyer one-pager.

## Start here

| What | Where |
|---|---|
| **Watch the trailer** (34.6 s) | [Catalogue → trailer](https://yousofalali.github.io/jordan-at-night/#trailer) |
| **Browse and play all 78 films** | [Catalogue](https://yousofalali.github.io/jordan-at-night/#films) |
| **Sponsor & buyer one-pager** | [PDF (one A4 page, 745 KB)](Jordan-at-Night-Sponsor-One-Pager.pdf) · [web version](https://yousofalali.github.io/jordan-at-night/one-pager.html) |
| **Film list** | [data/films.csv](data/films.csv) · [data/films.json](data/films.json) |
| **Credits & data licences** | [CREDITS.md](CREDITS.md) |
| **Contact** | press@steadywrk.app |

## What is in the box

- **78 masters** in the production archive: 1080 × 1920, 60 fps, 23.7–24.7 s, H.264/AAC stereo, **2.66 GB** total.
- **78 web previews** in this repo: 540 × 960, 30 fps, H.264/AAC, **108.7 MB** total — every film plays in the catalogue.
- **78 posters**: 540 × 960, extracted from the masters at 13.5 s, **3.7 MB** total.
- **Trailer**: 34.6 s, [1080p30 (9.3 MB)](media/trailer-jordan-at-night-1080p.mp4) and [720p30 (5.2 MB)](media/trailer-jordan-at-night-720p.mp4).
- **Five press stills** (1920 × 1080) and the trailer poster in `media/stills/` and `media/`.
- **Film list** with SHA-256 hashes of all 78 masters, previews and posters in `data/films.csv` / `data/films.json`.
- **Catalogue page** and **sponsor one-pager** (HTML + PDF), plus this README, CREDITS, LICENSE and the markdown brief.

The original 1080 × 1920 masters are **not** stored in this repository — they are 2.66 GB and stay in the production archive. They are delivered on licence or request. The 78 films are the same 78 in the catalogue; the previews are web encodes of them.

## The numbers, verified

| Claim | Evidence |
|---|---|
| 78 / 78 films present | `data/films.json`; `film_verification.csv` in the ship evidence |
| 1080 × 1920, 60 fps, H.264/AAC, 23.7–24.7 s | ffprobe of every master, recorded in `data/films.csv` |
| 2.66 GB masters | sum of the 78 master file sizes, 2,664,913,052 bytes |
| 108.7 MB previews, 3.7 MB posters | sum of the repo media files |
| 34.6 s trailer | ffprobe of the original 1080p60 press cut; web encodes are 1080p30 / 720p30 |
| 1,261 place names on the map | towns list used by the night-flight; 78 of them have a finished film |
| 43,258 lights | the show's own copy and on-screen caption |
| 78 / 78 previews play, 0 broken images, 0 console errors | headless Chrome QA on the staged catalogue |

Production QC reported integrated loudness of −14.4 to −12.8 LUFS and peaks ≤ −1 dBFS across the set. The browser QA, PDF render metrics and screenshots are recorded in the release evidence held with the production archive.

## How it was made

- **Films:** the film machine (`films.mjs`) takes a list of places and records one upright film per place, with its own music and the drop in the middle. The 78 masters are in the production archive `cuts/towns-b`.
- **Web encodes:** ffmpeg / libx264 — 540 × 960, 30 fps, CRF 31 `veryfast`, AAC 80k, faststart, no source metadata. The trailer was re-encoded from the 86.8 MB 1080p60 press cut to 1080p30 and 720p30.
- **Posters:** one frame per master at 13.5 s, scaled to 540 × 960.
- **Site:** hand-written HTML, CSS and vanilla JavaScript. No frameworks, no trackers, no cookies, no external requests. Fonts are self-hosted (OFL 1.1). Works from GitHub Pages; the catalogue is static and every card is a direct link to its preview even without JavaScript.
- **Catalogue features:** English + Arabic search (diacritic-insensitive), film-order and A–Z sort, "Surprise me", a playable modal with keyboard arrows and deep links (`#film=amman`), and a 34.6 s trailer player.

## Repository map

```
index.html                              the showcase / catalogue
one-pager.html                          sponsor & buyer one-pager (web + print source)
Jordan-at-Night-Sponsor-One-Pager.pdf   one-page A4 PDF (745 KB)
ONE-PAGER.md                            markdown version of the brief
README.md · CREDITS.md · LICENSE        docs and licences
assets/css/site.css                     catalogue styles
assets/css/one-pager.css                one-pager print styles
assets/js/site.js                       catalogue search, sort, modal player
assets/fonts/                           self-hosted OFL fonts
assets/og.jpg · favicon.svg · stars.svg social card and site art
media/clips/<slug>.mp4                  78 previews (540 × 960)
media/thumbs/<slug>.jpg                 78 posters (540 × 960)
media/stills/                           5 press stills (1920 × 1080)
media/trailer-*.mp4 · trailer-poster.jpg
data/films.json · films.csv             catalogue + hashes + probe data
```

## Broadcast status — read this

**The live broadcast is paused.** The 78-film library and trailer are finished and published; the separate night-flight stream is not running. GPU driver faults (`nvlddmkm` event 153) were logged on 26 December 2026 at 10:12, 11:04 and 20:06 PC; OBS was closed and Twitch, Kick and YouTube were dark at 06:36 Aqaba on 27 December 2026. A one-second NVENC probe passes, but that is not a stability soak. No audience figures are claimed. Relaunch requires a clean GPU stability window plus the owner's explicit go-ahead. Nothing about the live show was started for this release.

## Licence

Site code: MIT. Films, posters, trailer, music, previews, catalogue data and texts: © 2026 SteadyWrk, available to license — press@steadywrk.app. Third-party data and fonts remain under their own licences (see [CREDITS.md](CREDITS.md)). This repository and the one-pager are a proposal, not a signed offer.

*Published 27 December 2026 · Aqaba.*

---

## More from SteadyWrk

- **Storefront:** <https://steadywrk.app>
- **More public work:** [Jordan AI Noise](https://yousofalali.github.io/jordan-ai-noise/) · [Yansooni demo](https://yousofalali.github.io/yansooni-demo/) · [QAT](https://github.com/Yousofalali/qat) · [GZAL GODLIKE P0](https://github.com/Yousofalali/gzal-godlike/releases/tag/godlike-p0)
