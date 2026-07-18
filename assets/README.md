# Assets

Fonts are committed and self-hosted (no third-party requests). **Images and
videos are not committed** — the files in the Drive are large (45–105 MB
videos, 6 MB / HEIC photos) and could not be transcoded to web formats in the
build session. Everywhere media belongs, the page renders an intentional,
labelled **placeholder** (a `TBD` token that names the exact Drive source), so
the site looks complete and honest until the real files are dropped in.

Nothing here is invented. Bracketed placeholders from the briefing (`[ZAHL]`,
`[LOCATION]`, `[DATUM]`, `[LINK]`) render as visible `TBD` tokens (§0 of the
briefing).

## Committed

```
assets/
├── css/style.css                 # full design system (§3)
├── js/main.js                    # lang toggle, nav, reveal, CTA wiring
├── favicon.svg
├── fonts/
│   ├── Tanker-Regular.woff2      # Display / Wortmarke (from Drive, local)
│   ├── archivo-latin.woff2       # Body (self-hosted Google font, variable)
│   ├── archivo-latin-ext.woff2
│   ├── spacemono-400-latin.woff2 # Utility / labels
│   ├── spacemono-400-latin-ext.woff2
│   ├── spacemono-700-latin.woff2
│   └── spacemono-700-latin-ext.woff2
├── img/   (empty — drop images here, see mapping)
└── video/ (empty — drop videos here, see mapping)
```

## To add the real media

Convert to web formats (WebP for images with a JPG fallback, MP4/H.264 for
video, ideally < 5 MB, `muted`/`loop`/`playsinline`/`poster`, `preload="none"`
per §6.3), then place them here and replace the matching `.media--placeholder`
block with a real `<figure>`/`<video>`.

### Video (Drive → target)

| Drive file                    | Target path                      | Used on |
|-------------------------------|----------------------------------|---------|
| `aftermovie_20.06 2.mp4`      | `assets/video/aftermovie.mp4`    | `/` hero loop, `/presents` |
| `recap.MP4`                   | `assets/video/recap.mp4`         | `/movement` |
| `Promo01.mp4` / `Promo2.MP4` / `promo3.mp4` | `assets/video/promo-*.mp4` | `/upcoming`, social embeds |

Suggested hero markup once the file exists:

```html
<figure class="media">
  <video autoplay muted loop playsinline preload="none"
         poster="../assets/img/aftermovie-poster.jpg">
    <source src="../assets/video/aftermovie.mp4" type="video/mp4" />
  </video>
</figure>
```

### Images (Drive → target)

| Drive file                                   | Target path                     | Used on |
|----------------------------------------------|---------------------------------|---------|
| `VIVA LA MUJER a women's rave 2.PNG`         | `assets/img/viva-la-mujer.webp` | `/upcoming` NO.01 |
| `Mannheimer Morgen/` (7 scans)               | `assets/img/presse-mm-*.webp`   | `/booking`, `/presents` quote tile |
| `2026-07-04_Afrofusion_Social_Front/Back.JPG`| `assets/img/social-*.webp`      | card headers |
| `DSC00408`, `DSC07253`, event photos         | `assets/img/ref-*.webp`         | reference tiles |
| 1× landscape press photo                     | `assets/img/og-default.jpg`     | Open Graph (all pages) |

## Config (one-line activations)

`assets/js/main.js` → `SITE`:

- `contactEmail` — **empty (TBD).** Fill it and every Booking / Presents /
  Movement / Partner CTA upgrades from a disabled `TBD` state to a working
  `mailto:` with the correct prefilled subject.
- `instagram` — set to `@we.are.afrofuzion` (live).
- `soundcloud` — empty (TBD) — the Mix-Reihe link (§4.3 / §8).

## Still missing before go-live (briefing §7)

1. Numbers (guests/event, followers, reel views, newsletter size).
2. 3–5 press photos in the palette aesthetic (≥1 landscape for OG).
3. Mix series (2–3 sets, SoundCloud/Mixcloud).
4. Technical & hospitality rider PDF.
5. Long bio DE + EN.
6. Impressum + Datenschutz operator data (address, contact email).
7. Absolute domain for Open Graph `og:image` / `og:url` and a `sitemap.xml`.
