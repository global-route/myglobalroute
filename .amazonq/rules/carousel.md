# Featured Intelligence Carousel — Locked Rules

## Why this exists
The `.fi-card-img` carousel image has been broken and "fixed" multiple times.
Root causes were always the same: `height: auto`, `aspect-ratio`, `object-fit: fill`, and missing `object-position`.
These rules are LOCKED. Do not change them without reading this file first.

## The one correct CSS state for `.fi-card-img`

```css
.fi-card-img {
  display: block;
  width: 100%;
  height: 340px;        /* FIXED — never change to auto or remove */
  object-fit: cover;    /* COVER — never change to fill, contain, or none */
  object-position: top center; /* TOP CENTER — shows headline; .fi-card overflow:hidden clips horizontal overflow */
  border-radius: 6px 6px 0 0;
  margin: 0;
  flex-shrink: 0;       /* prevents collapse when fi-card-body grows */
  /* NO aspect-ratio — it conflicts with fixed height */
  /* NO height: auto — causes variable card heights across slides */
}

/* REQUIRED — clips cover-scaled image (wider than card) horizontally */
.fi-card {
  overflow: hidden;
}
```

## Why 320px, not 220px

The generated post images are 1200×630. The canvas layout is:
- y=60: wordmark
- y=82: category label
- y=200: headline line 1 (54px font)
- y=268: headline line 2
- y=336: headline line 3

At 220px height, the image was cut off mid-first-headline-line.
At 340px, the full first two headline lines are visible with the wordmark and category above.

## Rules — never violate these

1. `height` on `.fi-card-img` must always be a fixed px value (320px). Never `auto`, never `%`, never `aspect-ratio` alone.
2. `object-fit` must always be `cover`. Never `fill` (distorts), never `contain` (leaves gaps), never `none`.
3. `object-position` must always be `top center`. `.fi-card` has `overflow: hidden` which clips the cover-scaled image horizontally. `top left` causes right-side overflow on mobile because the scaled image is wider than the card.
4. Never add `aspect-ratio` to `.fi-card-img` — it overrides fixed height on some browsers.
5. Slides 1–3 must have `loading="eager"`. Slides 4+ use `loading="lazy"`.
6. Never add `height` or `width` HTML attributes to `.fi-card-img` elements — they fight the CSS fixed height.
7. `.fi-track` uses `translateX(-N * 100%)` — this works because `.fi-card` is `flex: 0 0 100%`. Do not change either.
8. `.fi-carousel` must keep `overflow: hidden` — removing it breaks the slide mask.

## What breaks the carousel (historical record)

| Change | Effect |
|---|---|
| `height: auto` on `.fi-card-img` | Each card height varies by image load state — cards shift on slide |
| `height: 220px` | Cuts off mid-headline — canvas headline starts at y=200, needs 320px to show fully |
| `object-fit: fill` | Image stretches/distorts to fill whatever box it's in |
| `object-position: center` (or omitted) | Crops the headline off the top of generated 1200×630 images |
| `object-position: top left` without overflow:hidden on .fi-card | Image overflows card to the right on mobile — visible as right-clip |
| Missing `overflow: hidden` on `.fi-card` | Cover-scaled image (wider than card) bleeds out of card boundary |
| `aspect-ratio: 1200/630` without fixed height | On wide viewports image is 630px tall, dominates card |
| `loading="lazy"` on slides 1–3 | Dimensions unresolved at paint — carousel geometry unstable on load |
| `width="1200" height="630"` HTML attrs | Browser intrinsic size fights CSS `height: 340px` |

## When adding new slides

```html
<!-- Slides 1-3: eager -->
<img src="..." alt="..." class="fi-card-img" loading="eager">

<!-- Slides 4+: lazy -->
<img src="..." alt="..." class="fi-card-img" loading="lazy">
```

No `width` or `height` HTML attributes on `.fi-card-img`. CSS controls sizing entirely.
