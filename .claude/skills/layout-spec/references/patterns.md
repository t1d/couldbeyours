# Patterns

Recipes for the pieces the page is made of. The names in brackets are the layout primitives from
Every Layout (Stack, Center, Cluster, Sidebar, Switcher, Reel, Frame), so a recipe can be talked
about without pointing at a file.

## Built

### Band (Box + Center)

A full-width background with the page container inside. Every section of the home page is one.

```astro
<Section id={anchors.x} aria-labelledby={headingId} tone="paper|sage|tint" space="normal|tight">
  …
</Section>
```

- Tones alternate (L6). Current order: Hero paper · Impressionen tint · Haltung paper (tight) ·
  Über mich sage · Angebot paper · Sprüche tint · Kontakt paper · footer dark.
- The hero and the gallery build their band by hand today (open issue); new sections don't.
- A section that ends in a decision (the offer, the contact) ends with the main button (L14).

### Heading block (Stack)

Label, heading, then an intro and the content.

```astro
<SectionHeading eyebrow={x.eyebrow} title={x.title} emphasis={x.emphasis} id={headingId} />
<p class="mt-6 max-w-md leading-relaxed text-ink-muted">{x.intro}</p>
<div class="mt-12">…content…</div>
```

`emphasis` sets one part of the title in the italic serif in sage-deep — at most one per heading.

### Split 5/7 (Sidebar → Switcher)

Picture and text side by side from `lg`, stacked below.

```astro
<Section wrapClass="lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-16">
  <div class="lg:col-span-5">…picture, aspect-4/5…</div>
  <div class="mt-12 lg:col-span-7 lg:mt-0">…heading block, text max-w-[34rem]…</div>
</Section>
```

Mirror it (7/5, picture right) to vary the rhythm from one split to the next. Between `sm` and
`lg`, if the picture would leave half the row empty, put it beside the heading
(`sm:grid sm:grid-cols-2 sm:gap-x-8`), not beside running text: half of a 640px screen holds
about 30 characters per line (L10).

### Card list (Grid)

Numbered cards on a tint: Angebot.

- `grid gap-4 lg:grid-cols-2 lg:gap-5`: one column below `lg`, 2 × 2 from there. Four across
  leave about 25 characters per line, two columns at 640–720px about 30: both below the 35 of
  L10.
- From `sm` the number sits beside the title: `sm:grid sm:grid-cols-[3.5rem_1fr]
sm:grid-rows-[auto_auto_1fr] sm:gap-x-6`, number and `h3` `sm:self-baseline`, the rest
  `sm:col-start-2`. It keeps the single column short and gives the text 45–57 characters.
- Card: `bg-paper-deep p-7`, number in italic serif sage (decorative, `aria-hidden`), `h3`, text
  (`max-w-md`), price pinned to the bottom (`mt-auto`, from `sm` `self-end` in the last row), so
  the prices of a row sit level.

### Ruled list (Stack with borders)

The ways to reach Svenja (Kontakt): a top rule in ink, a hairline under each row, the whole row is
the link (`py-6`, so far above 44px), label in `.label`, value in serif 2xl → 4xl, arrow right.

### Sewn-on card

A `bg-sage-light p-3` card with a dashed `border-sage-deep/50` just inside its edge: the
appointments card. Use the device for one card per page.

### Photo wall (Reel)

A row of photos at one height, scrolling sideways, starting on the container's left line and
running off the right edge, so the next photo always peeks in. Buttons (`.btn-round`) for mouse
users; a lightbox for the large view. Its own overflow container keeps the page from scrolling
sideways (L1).

### Masthead wordmark (Frame with container units)

`.name { container-type: inline-size }` and `font-size: …cqi` on the wordmark, so it is as wide as
its column. Used in the hero (h1, under a typewriter `.label` line "Svenja Storchenegger ·
Tägerwilen") and the footer sign-off.

## Proposed (not built — from the layout review, see open-issues.md)

### Masthead hero, like a woven garment label

- The wordmark runs across the full container width (≈ 100px at 1280) as the h1.
- Above or under it the typewriter line (built, above the h1 today).
- Below: lead, button and facts in 5 columns, the photo in 7.
- The header wordmark shows only after the masthead has scrolled away (`animation-timeline:
view()`, visible without support). The intro's logo could land in the masthead.
- Check: the button stays inside the first screen at 390 × 844 and 1280 × 800 (L13).

### Angebot as an order ticket

A ruled `<ol>` like the contact list. Each row: number in Courier ("01"), title in Cormorant, text
up to 60 characters per line, the price on the right behind a dotted leader; the button below
stays (L14). An alternative to the cards that matches Kontakt.

### Seams and notches as structure

- `Section.astro` gets a `seam` prop that draws `Seam` on its top edge — the way two white bands
  meet (L6).
- Labels become numbered notches: `01 / über mich` in `.label`.
- From 80rem, a hairline "grain line" in the left margin with a notch at each section start, which
  can double as in-page navigation. Hidden below that, static with "reduce motion".
- Rationing (L18): one seam per screen.

### Pattern-piece composition

Splits alternate sides (5/7, then 7/5); the contact card overlaps the band edge like a sewn-on
label (negative top margin); the photo wall keeps bleeding right. Only the column starts from L3,
so it doesn't drift.
