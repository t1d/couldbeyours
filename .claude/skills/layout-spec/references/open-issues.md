# Open issues

Where the code broke the spec at the layout review of 18 December 2026 (screenshots at 390, 768,
1024, 1280, 1600px; measured in the browser). Line numbers are from that state. Delete an entry
once it is fixed; add one when you find a new break you don't fix right away.

## P1

- **Privacy page scrolls sideways on phones** (L1, L9). The h1 "Datenschutzerklärung" is 416px
  wide at `text-5xl`; the page is 436px wide on 320–390px screens.
  `src/components/LegalPage.astro:14`. The article also re-types the page margin and width
  (`mx-auto max-w-3xl px-5 sm:px-8`, line 13) instead of `.wrap` (L1).
- **First screen doesn't say who and where** (L13, NN/g 2). "Svenja" and "Tägerwilen" are
  missing; the wordmark shows twice 50px apart on a phone (header and h1).
  `src/components/sections/Hero.astro:14-23`, `src/lib/content.ts` (`hero.tagline`, line 57).
- **h1 smaller than the h2** (L7): 35 vs 36px at 390, 45.6 vs 48px at 1024. At 1280 the hero text
  sits at the bottom of its column (`lg:items-end`, `Hero.astro:11`), leaving the top-left quarter
  of the first screen empty.
- **Two tint bands touch** (L6): Sprüche and Impressionen merge into one grey block about 2,100px
  tall at 1280. `src/components/sections/Quotes.astro:13`, `Gallery.astro:34`. Her work starts
  about 4 screens down at 1280 and 7 on a phone; see the recommended order in
  [hierarchy.md](hierarchy.md). `src/pages/index.astro:13-20`.
- **No button after the offer** (L14): Angebot ends without one.
  `src/components/sections/Services.astro:20-37`.
- **No header button from 768 to 1023px** (L14): `SiteHeader.astro:25` shows it only from `lg`,
  while the menu button hides from `md` (line 34).

## P2

- **Lines too long in Über mich** (L10): about 90 characters at 768px, because `max-w-prose` is
  65ch. `src/components/sections/About.astro:36, 39`. The portrait (`sm:max-w-md`, line 25) leaves
  the right half empty between 640 and 1023px (L3).
- **Legal pages: lines too long** (L10): 84–98 characters per line from 768px, because the text
  is `max-w-prose` (65ch) at 16px. `src/components/LegalPage.astro:19`. Found by
  `npm run layout:check`.
- **Service cards too narrow** (L10): 26–29 characters per line at 1024–1280 with four columns.
  `Services.astro:20` (`lg:grid-cols-4`). The heading block uses `md:flex` (line 10, L2) and wraps
  onto three lines at 768.
- **Hero photo 704 × 880px between 640 and 1023px**: the hero is 1,392px tall at 768. A 4:3 crop
  between `sm` and `lg` would keep it near one screen (L11). `Hero.astro:56`.
- **Columns don't line up** (L3): at 1280 right-hand blocks start at 576, 652, 664, 736 and 768px.
  Gutters: `gap-12` (Hero:11), `gap-x-12` (Gallery:35), `gap-x-6` (SiteFooter:23), `gap-16`
  elsewhere; Services and Gallery place their intro with `justify-between` / `justify-self-end`.
- **Footer repeats Kontakt** (L15): channels and the button again, and a full screen tall from `lg`.
  `src/components/SiteFooter.astro:16` (`lg:min-h-svh`), lines 23–40.
- **Intro blocks the page for 3.3s** on every arrival from outside (L16).
  `src/components/Intro.astro:29` and its timeline.
- **Sprüche change on their own without a pause button** (L16, WCAG 2.2.2). They pause only on
  hover. `src/components/sections/Quotes.astro:118-143`.

## P3

- **Heading → content distances vary** (L5): 32px (About:36), 40px (Contact:31), 56–64px
  (Quotes:21), 64px (Contact card, line 57). Spec: `mt-12`.
- **Band padding by hand** (L4): Hero (`pt-10 pb-16 md:pt-16 lg:pb-24`, Hero:11) and Gallery
  (lines 35 and 93) don't use `Section.astro`. Hero's `-mx-5` (line 46) re-types the page margin.
- **Band padding jumps at `md`** (L2): `Section.astro:18`. Target: the fluid `--space-band`
  tokens in [tokens.md](tokens.md).
- **Two label styles** (L18): Jost caps in `SectionHeading.astro:25`, the typewriter `.label` in
  Kontakt and the footer. Spec: `.label`, optionally numbered.
- **Two button wordings** (L14): "Termin vereinbaren" (`content.ts:47`) and "Termin anfragen"
  (`content.ts:287`).
- **Header links 23px tall** (L17): below 44px from 768 to 1023px and below 24px from 1024px.
  Add `.tap`. `SiteHeader.astro:17`.
- **Type sizes outside the roles** (L8): Statement `text-3xl sm:text-4xl lg:text-5xl`
  (`Statement.astro:11`; at 1024px its 48px is larger than the h1 and than the target h2 of about
  44px), legal h1 `text-5xl sm:text-6xl`, Kontakt card h3 `text-[clamp(1.75rem,3vw,2.5rem)]`
  (Contact:64), Intro `text-3xl sm:text-5xl md:text-6xl`.
