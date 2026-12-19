---
name: layout-spec
description: Layout spec for the could be yours website (Astro + Tailwind 4) — page grid, breakpoints, spacing, section rhythm, type sizes, line length, images, tap targets, the order and first screen of the home page, and the tailoring details that give the site its own character. Use when adding, changing or reviewing a section, page or component; when touching padding, margins, gaps, max-width, columns, breakpoints, font sizes, aspect ratios or the order of sections; when judging screenshots or asking whether something fits the design or "looks right". Not for colour values or wording.
---

# Layout spec: could be yours

The website of Svenja, a tailor with her own atelier in Tägerwilen. Calm and editorial, made from
her flyer: white paper, sage, near-black ink, the typewriter wordmark, the heart, hand-drawn seams.
It is one person's craft, not a template — the layout should feel made by hand, and still be easy
to use.

The spec is written the way Material Design writes its specs: **tokens → numbered rules → do and
don't → measurable checks**. MUST rules are fixed; a SHOULD rule may be broken only with a reason
in a code comment. Cite rules by number (L7) in reviews and commit messages.

## Workflow

1. Before a layout change, read the rules below. Open a reference when you need it:
   - [references/tokens.md](references/tokens.md): every value, the size classes, and the mapping
     to Material 3, Carbon and GOV.UK.
   - [references/patterns.md](references/patterns.md): recipes for bands, splits, card lists, the
     photo wall, and the tailoring ideas that are not built yet.
   - [references/hierarchy.md](references/hierarchy.md): the order of the home page, what the first
     screen must show, and the NN/g and Tilda principles behind it.
   - [references/open-issues.md](references/open-issues.md): where the current code breaks these
     rules. Don't fix those in passing; fix them when the task is about them, then delete the entry.
2. Build with what is there: `.wrap`, `Section.astro`, `SectionHeading.astro`, `Seam.astro`,
   `.btn`, `.tap`, `.label`. All values come from the tokens; no one-off pixel values.
3. Verify (see below) at the widths you touched, and always at 390 and 1280.

## Principles

1. **Who, what, where — at once.** Svenja, tailoring, Tägerwilen, and how to book.
2. **Show the work early.** Photos of her work convince more than sentences about it.
3. **One next step:** book an appointment. Everything else supports it.
4. **Calm and consistent,** so the few deliberate breaks read as intent, not as accidents.
5. **The craft shapes the structure** — seams, labels, notches, pattern pieces — but rationed.

## Tokens (summary — values in [tokens.md](references/tokens.md), source of truth `src/styles/global.css`)

| Token                | Value                                                    | Where                        |
| -------------------- | -------------------------------------------------------- | ---------------------------- |
| Page width           | 72rem incl. page margin, so content ≤ 68rem              | `--page-max`, `.wrap`        |
| Page margin          | 1.25rem; 2rem from `sm`                                  | `--page-pad`                 |
| Size classes         | compact < 40rem · medium 40–64rem · expanded ≥ 64rem     | Tailwind `sm`, `lg`          |
| Column gutter        | 4rem (`gap-x-16`), 12 columns from `lg`                  | split sections               |
| Band padding         | normal 5 → 7rem · tight 4 → 6rem                         | `Section.astro` `space`      |
| Heading → content    | 3rem (`mt-12`)                                           | after `SectionHeading`       |
| Measure (line width) | 45–75 characters, set in rem (`max-w-[34rem]` at 18px)   | body text                    |
| Image ratios         | 4:5 portrait · 3:4, 1:1 in the wall · 3:2 or 4:3 details | `aspect-*`                   |
| Touch target         | ≥ 44 × 44px below `lg`                                   | `.btn`, `.btn-round`, `.tap` |
| Focus                | 2px outline, 3px offset, `--ring`                        | global; `.on-ink` dark bands |

## Rules

**Grid and breakpoints**

- **L1 MUST** Every band's content sits in `.wrap` (normally through `Section.astro`). Never re-type
  the page margin or width (`px-5`, `-mx-5`, `max-w-3xl` as a page container): use
  `var(--page-pad)` and `var(--page-max)`. Nothing may make the page scroll sideways.
- **L2 MUST** Layout changes at `sm` (40rem) and `lg` (64rem) only. `md` is for the header alone
  (the button joins the menu button). Smaller adjustments (a font size, a gap) may use `sm` or `lg` too.
- **L3 MUST** From `lg`, side-by-side layouts use the 12-column grid with one gutter, 4rem:
  6/6, 5/7 or 7/5. A block's left edge starts at column 1, 6, 7 or 8 — no other positions. Below
  `lg` everything is one column; from `sm` a picture and its heading may sit side by side when
  the picture would otherwise leave half the row empty, as long as text keeps 35 characters per
  line (L10).

**Spacing**

- **L4 MUST** A band's vertical padding comes from `Section.astro` (`space="normal"` or `"tight"`),
  never typed by hand. The hero is the one band with its own top padding (it follows the header).
  Distances inside a band are always smaller than its padding.
- **L5 MUST** Fixed distances: label → heading 1rem (`mt-4`), heading → intro 1.5rem (`mt-6`),
  heading block → content 3rem (`mt-12`), paragraph → paragraph 1.25rem (`space-y-5`), text →
  buttons 2rem (`mt-8`). Layout distances use the steps 4, 5, 6, 8, 10, 12, 16, 20, 24, 28 of the
  0.25rem unit; half steps (`2.5`, `3.5`) only inside small components. What belongs together
  sits closer: the space inside a group is smaller than the space around it (Tilda, proximity).
- **L6 MUST** Two bands with the same tinted background (`sage`, `tint`) never touch. Two white
  bands may follow each other when the second is `space="tight"` or a seam marks the boundary.

**Type**

- **L7 MUST** The h1 is the largest text on the page at every width (the footer's sign-off wordmark
  and decorative glyphs excepted). SHOULD: from `sm`, at least 1.25 × the h2.
- **L8 MUST** Sizes come from the type roles in [tokens.md](references/tokens.md): h2 2 → 3rem
  (`text-heading`), h3
  1.5 → 1.875rem, lead 1.5rem serif, body 1.125rem, intros and cards 1rem, small 0.875rem, label
  0.8125rem. A statement or quote is never larger than the h2 at the same width.
- **L9 MUST** Every heading fits a 320px screen. German compounds ("Datenschutzerklärung") need a
  size that fits or `hyphens: auto` (the page is `lang="de-CH"`).
- **L10 MUST** Running text has 45–75 characters per line at every width (aim for about 65); from
  `sm`, text in cards and narrow columns has at least 35. Set the measure in rem, never in `ch`:
  one `ch` in Jost is about 1.4 average letters, so `max-w-prose` (65ch) gives about 90 characters.

**Images**

- **L11 MUST** Every image reserves its space (width and height, or an `aspect-*` class). Portrait
  slots are 4:5; the photo wall mixes 4:5, 1:1 and 3:4 at one height; atelier and detail shots
  are 3:2 or 4:3. The subject sits in the middle 60% of the frame, so crops at other widths hold.
- **L12 SHOULD** Images stay inside the container. Allowed bleeds: the hero photo full width below
  `sm`, and the photo wall running off the right edge.

**Hierarchy and the next step**

- **L13 MUST** After the intro, the first screen at 390 × 844 and at 1280 × 800 shows: the
  wordmark once as the biggest text, "Svenja", her craft (Schneiderin / Atelier), "Tägerwilen",
  and the main button in full — and, once there is one, a real photo of her work. SHOULD: the
  next band peeks in at the bottom, so the hero doesn't look like the whole page (NN/g 3.1).
- **L14 MUST** One wording for the main button everywhere (`cta.label` in `content.ts`). At most
  one filled `.btn` per screen besides the header's. A button follows the hero, the offer
  (Angebot) and the contact section; the header shows it from `md`, the links from `lg`, the menu
  button below `lg`.
- **L15 SHOULD** A fact appears at most twice on the page. The ways to reach Svenja live in Kontakt;
  the footer signs off (seam, wordmark, tagline, legal links).
- **L16 MUST** An intro that covers the page is a splash screen (NN/g 5.4): at most 1.2s, clicks
  go through to the page, once per visit, never with "reduce motion". Anything that moves on its
  own for more than 5s has a visible pause control (WCAG 2.2.2).

**Touch and focus**

- **L17 MUST** Below `lg`, everything tappable is at least 44 × 44px: `.btn` (48px), `.btn-round`
  (44px), `.tap` on small text links. `.btn-sm` (40px) only from `lg`; from `lg` the minimum is
  24 × 24px (WCAG 2.5.8). Links inside running text are exempt. The 2px focus ring shows on every
  band (`.on-ink` on dark ones).

**Character**

- **L18 SHOULD** Brand devices are rationed: at most one seam per screen, and only on a boundary
  (band, card, footer). The typewriter face is for the wordmark and labels only (lowercase). At
  most three hearts per screen. One label style above headings.

## Signature exceptions (on purpose — don't "fix" them)

- The hero photo runs to the screen edges on phones.
- The photo wall starts on the container line and runs off the right edge, one photo peeking in.
- The wordmark sized with container units (`10cqi`) to fill its column (hero, footer sign-off).
- The large quotation mark above the Sprüche.
- The appointments card "sewn on" with a dashed seam inside its edge (Kontakt).
- The full-screen mobile menu with large serif links and the button at the bottom.

A new exception goes on this list with its reason. It must not break L1, L10, L13, L14, L16, L17.

## Do and don't

- **Do** `<Section tone="tint" space="tight">`. **Don't** `<section class="py-20 md:py-28"><div class="wrap">`.
- **Do** `max-w-[34rem]` on 18px text. **Don't** `max-w-prose` with Jost.
- **Do** `lg:grid-cols-12 lg:gap-x-16` with `lg:col-span-5` + `lg:col-span-7`. **Don't** a fourth
  gutter size or `justify-between` to place a column.
- **Do** `mt-12` between every section heading and its content. **Don't** `mt-14` here, `mt-16` there.
- **Do** `draw tap` on a small text link. **Don't** leave a 23px-high link for a thumb.
- **Do** paper → tint → paper. **Don't** two `tint` bands in a row.
- **Do** reuse `SectionHeading`. **Don't** invent another label style.

## Verify

1. `npm run build`, then `npm run layout:check`. The script serves `dist/`, opens `/`,
   `/impressum/` and `/datenschutz/` at 360, 390, 640, 768, 1024, 1280 and 1600px with "reduce motion",
   saves full-page and first-screen screenshots to `.layout-check/`, and checks L1/L9 (sideways
   scrolling), L6, L7, L10, L11, L13 and L17. It exits with 1 when a MUST rule fails. Options:
   `--url http://localhost:4321` (check a running server), `--widths 390,1280`, `--pages /`.
2. Open the screenshots of the widths you touched with the Read tool and look at them.
3. Check by eye what the script can't: L3 column starts, L5 distances, L12 bleeds, L14 one button
   per screen, L15 repeats, L16 motion (`--motion` plays the intro), L18 rationing, and that the
   signature exceptions are still there.
4. Changes that move known issues: update [open-issues.md](references/open-issues.md).
