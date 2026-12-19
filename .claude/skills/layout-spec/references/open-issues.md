# Open issues

Where the code breaks the spec. Found at the layout review of 18 December 2026 (screenshots at 390,
768, 1024, 1280, 1600px; measured in the browser); the P1 entries were fixed on 19 December 2026.
Line numbers are from that state. Delete an entry once it is fixed; add one when you find a new
break you don't fix right away.

## P1

None open.

## P2

- **Lines too long in Über mich** (L10): 88–89 characters at 768px, because `max-w-prose` is
  65ch. `src/components/sections/About.astro:36, 39`. The portrait (`sm:max-w-md`, line 25) leaves
  the right half empty between 640 and 1023px (L3).
- **Service cards too narrow** (L10): 20–28 characters per line at 1024, 1280 and 1600 with four
  columns. `Services.astro:21` (`lg:grid-cols-4`). The heading block uses `md:flex` (line 11, L2)
  and wraps onto three lines at 768.
- **Hero photo 704 × 880px between 640 and 1023px**: the hero is about 1,400px tall at 768. A 4:3
  crop between `sm` and `lg` would keep it near one screen (L11). `Hero.astro:58`.
- **Columns don't line up** (L3): at 1280 the footer's second column and the intros of Angebot and
  Impressionen start off the column lines. Gutters: `gap-x-12` (Gallery:35), `gap-x-6`
  (SiteFooter:23), `gap-x-16` elsewhere; Services and Gallery place their intro with
  `justify-between` (Services:11) / `justify-self-end` (Gallery:43).
- **Footer repeats Kontakt** (L15): channels and the button again, and a full screen tall from `lg`.
  `src/components/SiteFooter.astro:16` (`lg:min-h-svh`), lines 23–40.
- **Intro blocks the page for 3.3s** on every arrival from outside (L16).
  `src/components/Intro.astro:29` and its timeline.
- **Sprüche change on their own without a pause button** (L16, WCAG 2.2.2). They pause only on
  hover. `src/components/sections/Quotes.astro`, its rotation script.

## P3

- **h1 only 1.17 × the h2 between 1024 and about 1100px** (L7 SHOULD, 1.25): the wordmark is
  limited by its 7-column width there. Larger only with a wider text column or a smaller h2.
- **Wordmark twice on a phone** (L13): the header and the h1 show "could be yours" about 50px
  apart. The masthead idea in [patterns.md](patterns.md) hides the header's while the h1 is in
  view.
- **Heading → content distances vary** (L5): 32px (About:36), 40px (Contact:31), 56–64px
  (Quotes:21), 64px (Contact card, line 57). Spec: `mt-12`.
- **Band padding by hand** (L4): Hero (`pt-10 pb-16 md:pt-16 lg:pb-24`, Hero:11) and Gallery
  (lines 35 and 93) don't use `Section.astro`.
- **Band padding jumps at `md`** (L2): `Section.astro:18`. Target: the fluid `--space-band`
  tokens in [tokens.md](tokens.md).
- **Two label styles** (L18): Jost caps in `SectionHeading.astro:25`, the typewriter `.label` in
  the hero, Kontakt and the footer. Spec: `.label`, optionally numbered.
- **Two button wordings** (L14): "Termin vereinbaren" (`content.ts:51`) and "Termin anfragen"
  (`content.ts:292`).
- **Type sizes outside the roles** (L8): Kontakt card h3 `text-[clamp(1.75rem,3vw,2.5rem)]`
  (Contact:64), Intro `text-3xl sm:text-5xl md:text-6xl` (Intro:21).
