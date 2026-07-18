# Afrofuzion — EPK / Artist & Promoter Profile

Static multi-page website built from the EPK briefing
(`AFROFUZION / PALETTE v3 · WASHED · WARM · UK`). **Vanilla HTML/CSS/JS, no
framework, no build step** — deploys straight to GitHub Pages.

**bass with purpose** · Mannheim · since 2024.

## Structure

| Route          | File                     | Purpose |
|----------------|--------------------------|---------|
| `/`            | `index.html`             | Hub — wordmark, three doors, next date, proof strip |
| `/movement/`   | `movement/index.html`    | Crew profile — “wer mitbaut, spielt” |
| `/presents/`   | `presents/index.html`    | Promoter profile |
| `/booking/`    | `booking/index.html`     | Artist profile / EPK — **DE + EN** |
| `/upcoming/`   | `upcoming/index.html`    | Pipeline — projects with three exits each |
| `/partner/`    | `partner/index.html`     | Media kit — **unlisted** (noindex, not in nav) |
| `/impressum/`  | `impressum/index.html`   | Legal (DE) |
| `/datenschutz/`| `datenschutz/index.html` | Privacy (DE) |
| —              | `404.html`               | Not-found page |

Navigation is the four parallel entries **Movement · Presents · Booking ·
Upcoming** plus a DE/EN toggle. `/partner` stays out of the nav by design
(§5.1) and is reached via the four “Nebensatz” entry points.

## Design system (§3)

- **Colours:** obsidian `#100E18`, ember `#CE3B2B` (a single hit per viewport,
  never a surface), aurum `#DCA63C` (type + hairlines only, never a fill),
  bruise `#9A828C`, concrete `#8D897F`, surplus `#97926D`. A warm `--paper`
  reading tone is added only to meet the contrast floor (§6.3).
- **Type:** Tanker (display/wordmark, local), Archivo (body), Space Mono
  (labels/meta). All self-hosted — no Google Fonts requests (GDPR).
- **Layout:** radius 0, 1px aurum hairlines, visible brutalist grid,
  scanline grain + halftone overlays, one scroll-reveal, `prefers-reduced-motion`
  respected, keyboard focus in aurum, responsive to 360 px.
- **Components:** SPEC-CARD, CTA-BLOCK, PROOF-STRIP, PRESS-KIT-BLOCK (§3.4).

## Placeholders

Values in square brackets in the briefing are **not invented** — they render
as visible `TBD` tokens. Media that exists in the Drive but couldn’t be
transferred in the build session also renders as labelled placeholders. See
[`assets/README.md`](assets/README.md) for the full asset mapping and the
one-line activations (contact email, socials, media).

## Deploy (GitHub Pages)

1. Settings → Pages → Build and deployment → **Deploy from a branch**.
2. Branch: your published branch (or `main` after merge), folder `/ (root)`.
3. `.nojekyll` is present, so files are served as-is.

Asset and inter-page links are **relative**, so the site works both at a domain
root (custom domain / `user.github.io`) and under a project subpath
(`user.github.io/afrofuzion/`). If you use a custom domain, add a `CNAME` file.

## Local preview

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
