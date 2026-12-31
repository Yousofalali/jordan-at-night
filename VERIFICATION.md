# Verification record — Jordan at Night, Release 1.0

**Public URL:** https://yousofalali.github.io/jordan-at-night/
**Published:** 27 December 2026 (Aqaba) · content commit `cfc72992bacca086e364e1989a91e82cc4dec10c` · CSV hash columns and this record added in follow-up commits
**Repository:** public · `Yousofalali/jordan-at-night` · default branch `main` · GitHub Pages (legacy build from `/`, HTTPS enforced)

This file records what was checked from outside, without credentials, at publication. Checks below were run on 27 December 2026 between 03:55 and 04:00 UTC (06:55–07:00 Aqaba).

## 1. Repository and Pages

- Anonymous GitHub API: `private=false`, `visibility=public`, `default_branch=main`, `has_pages=true`.
- GitHub Pages build for content commit `cfc7299`: `status=built`, no error (created 03:54:20 UTC, finished 03:55:03 UTC).
- All requests below used `curl.exe` with **no cookies and no auth headers**; redirects followed.

## 2. Unauthenticated HTTP checks

| Asset | URL | Status | Content-Type | Bytes |
|---|---|---|---|---:|
| Catalogue | `/` | 200 | text/html; charset=utf-8 | 103,959 |
| One-pager (web) | `/one-pager.html` | 200 | text/html; charset=utf-8 | 8,530 |
| One-pager (PDF) | `/Jordan-at-Night-Sponsor-One-Pager.pdf` | 200 | application/pdf | 745,007 |
| Trailer 1080p | `/media/trailer-jordan-at-night-1080p.mp4` | 200 | video/mp4 | 9,323,155 |
| Trailer 720p | `/media/trailer-jordan-at-night-720p.mp4` | 200 | video/mp4 | 5,239,805 |
| Trailer poster | `/media/trailer-poster.jpg` | 200 | image/jpeg | 90,102 |
| Preview: Aqaba | `/media/clips/aqaba.mp4` | 200 | video/mp4 | 1,367,572 |
| Preview: Amman | `/media/clips/amman.mp4` | 200 | video/mp4 | 1,641,774 |
| Preview: Wadi Musa | `/media/clips/wadi-musa.mp4` | 200 | video/mp4 | 1,306,307 |
| Preview: Al Qastal | `/media/clips/al-qastal.mp4` | 200 | video/mp4 | 1,455,749 |
| Preview: Rujm ash Shami al Gharbi | `/media/clips/rujm-ash-shami-al-gharbi.mp4` | 200 | video/mp4 | 1,457,874 |
| Poster: Amman | `/media/thumbs/amman.jpg` | 200 | image/jpeg | 50,426 |
| Still: Aqaba | `/media/stills/still-aqaba.jpg` | 200 | image/jpeg | 242,266 |
| Social card | `/assets/og.jpg` | 200 | image/jpeg | 94,096 |
| CSS catalogue | `/assets/css/site.css` | 200 | text/css; charset=utf-8 | 34,923 |
| CSS one-pager | `/assets/css/one-pager.css` | 200 | text/css; charset=utf-8 | 8,741 |
| JS catalogue | `/assets/js/site.js` | 200 | application/javascript; charset=utf-8 | 9,900 |
| Font: Cormorant Garamond | `/assets/fonts/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2` | 200 | font/woff2 | 37,640 |
| Font: Manrope | `/assets/fonts/manrope-latin.woff2` | 200 | font/woff2 | 24,532 |
| Font: Noto Kufi Arabic | `/assets/fonts/CSRk4ydQnPyaDxEXLFF6LZVLKrodrOYFFlKp.woff2` | 200 | font/woff2 | 123,688 |
| Film list CSV | `/data/films.csv` | 200 | text/csv; charset=utf-8 | 27,419 |
| Film list JSON | `/data/films.json` | 200 | application/json; charset=utf-8 | 90,951 |
| Credits | `/CREDITS.md` | 200 | text/markdown; charset=utf-8 | 4,159 |
| A missing path | `/this-page-does-not-exist` | 404 | text/html; charset=utf-8 | 1,321 (custom 404) |

The catalogue `Last-Modified` header was `Sun, 27 Dec 2026 03:54:59 GMT`; `Server: GitHub.com`; `Strict-Transport-Security` present.

## 3. Integrity — public bytes vs local build

Binary assets downloaded from the public URL are **byte-identical** (SHA-256) to the local build:

| Asset | SHA-256 (local = public) |
|---|---|
| `index.html` | `1dc58475db61601ea20df0003f908635c03a19274b91e1cd63f4c4d1ae51400e` |
| `one-pager.html` | `9bfdadccdac11895824f26fbc900062c68e6d7f82406fccd35c41dc6b98cca7d` |
| `Jordan-at-Night-Sponsor-One-Pager.pdf` | `9e8d202d2f1c6b7d54151065cae853791e83461d3f5e0d9d30f43ae4a4acb6d7` |
| `media/trailer-jordan-at-night-1080p.mp4` | `89b4ce671efb136269b1592a6abe2a3fe98b173be89d831a2cc64ae703697cb7` |
| `media/trailer-jordan-at-night-720p.mp4` | `b072e02e42af23c0af33d621377fb073ae27c339c21d106e65cdbd5d72e26664` |
| `media/clips/aqaba.mp4` | `35a33d2c0d00959d559952c2b028d99f016bc1e5aa66e0f82b4eaa16c92d5f3a` |
| `media/clips/amman.mp4` | `c9ecf902c69d9f75888be99598e8873baf3a68923798476dc97302a4d103b3de` |
| `media/clips/wadi-musa.mp4` | `e23ce4f0fc71aa4078df5ca1cf97e7ed81631028757d9cc523fed1e9bc97931` |
| `media/clips/al-qastal.mp4` | `787775e286d05d35340c7ddc19b02cad4ca3d521ca0a2d44bf4a4d05cd2dc191` |
| `media/thumbs/amman.jpg` | `cd9c0dd52c8c9b03da74c534b2064294abfc4e7d3c5751cad6f6310a9991c130` |
| `assets/css/site.css` | `d3547e5ee54fd636ea5ce6f75898c198a37e2fbed06ee7762c39530941867f68` |
| `assets/js/site.js` | `b65e174d30e1bfbad499e76e4711cc2db59d33eaf4c3327fbb493fbdf43c8a9` |

The two text data files are stored with LF line endings on GitHub while the local generation working copy has CRLF. They are **identical after normalising CRLF→LF** (expected Git behaviour). Public SHA-256:

- `data/films.csv` (LF): `0d0957eefac89b0a99bf5cd80841de270d525c00dbae5e60198b939273753dc3` — 79 lines (header + 78 films); includes the SHA-256 of every master, preview and poster. (Before the hash columns were added, the CSV was 16,771 bytes.)
- `data/films.json` (LF): `c1584b2a9cfe18c57287e1e1a4af12ba525f989b65453471d6c6ada2a94ee659` — 78 films, first Aqaba, last Al Qastal.

## 4. Live browser QA (headless Chrome 160 against the public URL)

- Title `Jordan at Night — 78 films from above`; canonical URL and `og:image` point at the public site.
- **78 film cards**, **81 images** (78 posters + 3 hero posters): **0 broken images**.
- Fonts: `document.fonts.status = loaded`; Cormorant Garamond, Manrope and Noto Kufi Arabic all report available.
- **Trusted mouse click** on the first card: dialog opens on **Aqaba**, video `currentSrc` is `https://yousofalali.github.io/jordan-at-night/media/clips/aqaba.mp4`, `paused=false`, `muted=false`, `currentTime=3.05 s`, `readyState=4`, no media error, URL hash `#film=aqaba`.
- **Trailer**: clicking "Watch the trailer" scrolls to the section and plays the public 1080p MP4 (`currentTime=1.95 s`, `paused=false`, no error). Its duration is 34.6 s.
- **0 console errors / exceptions**.
- Staging QA also covered: English search `amman` → 2 results (Amman, Bab Amman); Arabic search `عمان` → the same 2 (diacritic-insensitive); `zzzz` → 0 results with an empty state and working clear button; A–Z sort → Abu Hammur, Abu Nusayr, Adir; film order → Aqaba, Amman, Irbid; next/previous and arrow-key navigation; `#film=wadi-musa` deep link; mobile 390 × 844 viewport with no horizontal overflow.

## 5. Film manifest — 78 / 78

Every master was probed and hashed (read-only on the originals):

- 78 / 78 files present; **1080 × 1920**, **60 fps**, H.264 video + AAC stereo audio.
- Durations **23.684–24.658 s**; 78 masters total **2,664,913,052 bytes (2.66 GB)**.
- 78 / 78 previews encoded at **540 × 960, 30 fps**, H.264/AAC — total **108.7 MB**; all probes match the master duration within 0.2 s.
- 78 / 78 posters extracted at 13.5 s, 540 × 960 — total **3.7 MB**.
- Every master, preview and poster has a SHA-256 recorded in `data/films.csv` and `data/films.json`.
- File names match the 78-entry place list exactly: 78 matched, 0 missing, 0 extras.

## 6. One-pager PDF

- 745,007 bytes · `%PDF-1.4` · **1 page** (`/Type /Page` count = 1).
- Print-media render at A4 (794 × 1123 CSS px): sheet scroll height equals A4 height, footer bottom at 1,096 px of 1,123 px; hero image loaded; fonts loaded. No content is clipped.

## 7. Honest limits — what is *not* verified or claimed

- **No audience figures** are claimed. The live night-flight broadcast is paused; Twitch, Kick and YouTube were dark at 06:36 Aqaba on 27 December 2026. Nothing was streamed for this release.
- Only **5 of the 78 preview clips** were downloaded anonymously and hash-compared individually; all 78 were validated locally (probe + hash + browser image/video paths) and the full manifest is public. The remaining 73 previews are served from the same GitHub Pages deployment and the same directory.
- The **original 1080 × 1920 masters** are not stored in this repository (2.66 GB); they remain in the production archive and are delivered on licence/request. The 78 previews are web encodes of all 78 masters.
- **Loudness QC** figures (−14.4 to −12.8 LUFS, peaks ≤ −1 dBFS) come from the production QC pass and were not re-measured during publication; resolution, frame rate, duration and audio presence were re-probed for all 78.
- Search, sort and modal interaction tests were run on the staging copy before the push and the key paths (card count, images, fonts, player, trailer) were re-run against the live URL afterwards.
- The one-pager is a **proposal**, not a signed offer; rates are on request.

*This record is maintained in the repository. Latest commit and build status are visible on GitHub. Last updated 27 December 2026.*
