# Tokens

All values for the layout of could be yours. `src/styles/global.css` is the source of truth for
anything already defined there; this file explains the values and marks the ones that are a target
and not built yet (see [open-issues.md](open-issues.md)).

Fluid values run from a 360px screen to 1152px, where `.wrap` stops growing (72rem), and are
written as `clamp(min, intercept + slope·vw, max)`, as Utopia does.

## Size classes and breakpoints

| Class    | Width      | Tailwind | Material 3 breakpoint (dp)     | What changes here                                      |
| -------- | ---------- | -------- | ------------------------------ | ------------------------------------------------------ |
| compact  | < 40rem    | —        | compact < 600                  | one column, page margin 1.25rem, hero photo full width |
| medium   | 40 – 64rem | `sm`     | medium 600–839, expanded start | page margin 2rem; picture + text may pair up           |
| expanded | ≥ 64rem    | `lg`     | expanded 840–1199              | 12-column grid, header links                           |
| (large)  | ≥ 72rem    | —        | large 1200–1599, XL ≥ 1600     | nothing: the container has stopped growing             |
| header   | ≥ 48rem    | `md`     | —                              | the button joins the menu button; links from `lg`      |

Carbon (sm 20rem / md 42rem / lg 66rem / xlg 82rem) and GOV.UK (tablet 641px, desktop 769px) cut
at similar places. Two layout breakpoints are enough for a one-pager; a third one mostly produces
in-between states nobody checks.

## Page

| Token        | Value                    | Status | Note                                                      |
| ------------ | ------------------------ | ------ | --------------------------------------------------------- |
| `--page-max` | 72rem (1152px)           | built  | Outer width of `.wrap`, margins included: content ≤ 68rem |
| `--page-pad` | 1.25rem; 2rem from 40rem | built  | M3 uses 16 → 24dp; a little more suits an editorial page  |
| grid         | 12 columns from `lg`     | built  | Splits 6/6, 5/7, 7/5; left edges at column 1, 6, 7 or 8   |
| gutter       | 4rem (`gap-x-16`)        | partly | Hero, About, Contact use it; Gallery, Footer not          |
| card gap     | 1rem → 1.25rem at `lg`   | built  | `gap-4 lg:gap-5`                                          |

## Spacing

The unit is Tailwind's 0.25rem (4px), the same as Material's 4dp grid.

| Use                     | Value                     | Class                      | Status                                  |
| ----------------------- | ------------------------- | -------------------------- | --------------------------------------- |
| Band padding, normal    | 5rem → 7rem               | `Section` `space="normal"` | built as `py-20 md:py-28`; target fluid |
| Band padding, tight     | 4rem → 6rem               | `Section` `space="tight"`  | built as `py-16 md:py-24`; target fluid |
| Label → heading         | 1rem                      | `mt-4`                     | built (`SectionHeading`)                |
| Heading → intro text    | 1.5rem                    | `mt-6`                     | built                                   |
| Heading block → content | 3rem                      | `mt-12`                    | mostly; Quotes, Contact, About differ   |
| Paragraph → paragraph   | 1.25rem                   | `space-y-5`                | built                                   |
| Text → buttons, facts   | 2rem                      | `mt-8`                     | built (Hero)                            |
| Card padding            | 1.75rem                   | `p-7`                      | built                                   |
| Layout steps            | 4 5 6 8 10 12 16 20 24 28 | `mt-*`, `gap-*`            | —                                       |
| Component steps         | 0.5 – 3.5 incl. halves    | inside buttons, labels     | —                                       |

Target tokens for the band padding, to replace the jump at `md` with a ramp (same end values):

```css
--space-band: clamp(5rem, 4.091rem + 4.04vw, 7rem); /* 80 → 112px */
--space-band-tight: clamp(4rem, 3.091rem + 4.04vw, 6rem); /* 64 → 96px */
```

## Type roles

Faces: Cormorant Garamond (headings, leads, quotes), Jost (text), Courier Prime Bold (wordmark and
labels only).

| Role            | Size                                             | Line height  | Status / current code                                           |
| --------------- | ------------------------------------------------ | ------------ | --------------------------------------------------------------- |
| display (h1)    | fills its column, `10cqi`; ≥ every other         | 1            | Hero wordmark `clamp(1.75rem,10cqi,4rem)`, 7 columns at `lg`    |
| h2 (heading)    | `clamp(2rem, 1.545rem + 2.02vw, 3rem)` 32 → 48px | tight (1.25) | built: `--text-heading`, class `text-heading`                   |
| statement/quote | ≤ h2 at the same width                           | 1.2          | Statement `text-heading`; quotes `clamp(1.75rem,3.6vw,2.75rem)` |
| h3              | 1.5rem → 1.875rem (`text-2xl sm:text-3xl`)       | tight        | built as `text-3xl`                                             |
| lead            | 1.5rem serif, medium                             | 1.35         | built (About)                                                   |
| body            | 1.125rem (`text-lg`)                             | 1.625        | built                                                           |
| intro, card     | 1rem                                             | 1.625        | built                                                           |
| small           | 0.875rem (`text-sm`)                             | 1.5          | built                                                           |
| label           | 0.8125rem typewriter, lowercase (`.label`)       | 1.2          | built; `SectionHeading` still uses Jost caps 0.75rem            |

Why h2 starts at 2rem: on a 390px phone the one-line wordmark can be at most about 36px (heart and
14 letters ≈ 9.5em in 350px), and the h1 must stay the largest text (L7). Cormorant runs small, so
32px still reads as a heading. `text-heading` also sets the title of the legal pages, so
"Datenschutzerklärung" fits a 320px screen (L9).

Headings get `text-balance`; running text `text-pretty`. Long German words: `hyphens: auto` on
headings that can be long, or a size that fits 320px.

## Measure (line width)

Measured in rendered characters, because `ch` is the width of "0" and Jost's "0" is wider than its
average letter (65ch ≈ 90 characters).

| Text               | Width            | Gives about               |
| ------------------ | ---------------- | ------------------------- |
| body, 1.125rem     | `max-w-[34rem]`  | 62–68 characters          |
| intro, card, legal | `max-w-md` 28rem | 60–68 characters          |
| lead, 1.5rem serif | `max-w-[38rem]`  | 55–62 characters          |
| statement, quotes  | `max-w-3xl/4xl`  | ≤ 40 characters, balanced |

Limits: 45–75 per line for running text (Bringhurst 45–75, ideal 66; WCAG 1.4.8 AAA ≤ 80), at
least 35 in cards.

## Images

| Slot                    | Ratio         | Note                                                     |
| ----------------------- | ------------- | -------------------------------------------------------- |
| Hero, About (portraits) | 4:5           | Hero 5 columns wide at `lg`, so its bottom stays in view |
| Photo wall              | 4:5, 1:1, 3:4 | one height `clamp(17rem, 40svh, 22.5rem)`                |
| Atelier, details (new)  | 3:2 or 4:3    | wide slots, e.g. a hero between `sm` and `lg`            |

Astro's `<Picture>` writes width and height, which reserves the space; `aspect-*` and
`object-cover` set the crop. Keep the subject in the middle 60%.

## Touch and focus

| Item               | Value                                                             | Reference                                    |
| ------------------ | ----------------------------------------------------------------- | -------------------------------------------- |
| Touch target       | ≥ 44 × 44px below `lg`                                            | Apple HIG 44pt; M3 48dp; WCAG 2.5.5 AAA 44px |
| Pointer target     | ≥ 24 × 24px from `lg`                                             | WCAG 2.5.8 AA                                |
| `.btn` / `.btn-sm` | 48px / 40px high                                                  | `.btn-sm` from `lg` only                     |
| `.btn-round`       | 44 × 44px                                                         | photo wall, lightbox                         |
| `.tap`             | stretches a link's hit area by 0.75rem up/down, 0.5rem left/right |                                              |
| Focus ring         | 2px solid `--ring`, 3px offset                                    | WCAG 2.4.13 AAA: 2px, 3:1                    |

## How other systems map

| Here                    | Material 3                        | Carbon                    | GOV.UK                         |
| ----------------------- | --------------------------------- | ------------------------- | ------------------------------ |
| compact/medium/expanded | window size classes               | sm/md/lg breakpoints      | mobile/tablet/desktop          |
| `--page-pad`            | margins 16/24dp                   | 2x grid, gutter 32px      | page margin 15/30px            |
| 0.25rem unit            | 4dp grid                          | spacing-01 … 13 (2–160px) | spacing 0–9 (responsive pairs) |
| band padding            | —                                 | spacing-12/13 (96/160px)  | spacing 8/9 (30–60px)          |
| type roles              | display/headline/title/body/label | type sets                 | xl/l/m/s heading sizes         |
| 12 cols from `lg`       | panes, not columns                | 16 columns                | fractions ¼ … full             |
