# Hierarchy: order and first screen

What the home page has to do, in which order, and the principles behind it. Sources:
NN/g "Homepage Design: 5 Fundamental Principles" and Tilda's "Web design principles" (links in
[sources.md](sources.md)).

> Note: these principles were taken from search summaries of the two articles, because the
> network of the session that wrote this skill could not open the pages. NN/g's five principles
> are complete; for Tilda, eight of ten were recovered. Re-read the originals when you can.

## NN/g: five homepage principles, applied

| Principle                                  | For this site                                                                                                          |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| 1. Easy access to the homepage             | The wordmark in the header links to `/` on every page; Impressum and Datenschutz too.                                  |
| 2. Communicate who you are and what you do | First screen: Svenja, tailor, atelier in Tägerwilen. "could be yours · Atelier" alone is a brand, not an answer (L13). |
| 3. Reveal content through examples         | Show her work early: real photos in the hero, the photo wall high on the page.                                         |
| 4. Prompt actions and navigation           | One button, "Termin vereinbaren", after the hero, the offer and in Kontakt; four header links (L14).                   |
| 5. Keep it simple                          | No repeats (L15), no long intro (L16), one idea per band.                                                              |

Set aside for now, because one person's one-pager has no use for them: a search box (four anchors
are the whole structure), news and dated items (the photo wall already shows what is new),
audience paths and category menus (one audience), login, jobs and company pages (revisit when the
shop comes).

## Tilda: principles, applied

| Principle               | For this site                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------- |
| Hierarchy               | Size says rank: h1 > h2 > h3 > text (L7, L8). One focal point per band.                 |
| Emphasis / contrast     | One italic word per heading; one filled button per screen (L14).                        |
| White space             | Generous band padding (L4); text never runs wider than its measure (L10).               |
| Colour palette          | The flyer's: paper, sage, ink. Sage `#8e9b8d` is for lines only, never text.            |
| Consistency             | One container, one gutter, fixed distances (L1–L5). Breaks only as listed exceptions.   |
| Modularity / grid       | 12 columns from `lg`, left edges at columns 1, 6, 7, 8 (L3).                            |
| Anchor objects          | The wordmark, the heart and the seams recur and tie the page together — rationed (L18). |
| Reading patterns (Z, F) | Hero reads as a Z (wordmark → photo → text → button); lists read as an F (ruled rows).  |

## Order of the home page

Current: Intro · Hero · Haltung · Über mich · Angebot · Sprüche · Impressionen · Kontakt · footer.

Her work appears about four screens down at 1280 and seven on a phone, and Sprüche and
Impressionen share a tint. Recommended (not applied yet):

1. **Hero** (paper): who, what, where, the button, a photo of her work.
2. **Impressionen** (tint): the work, early (NN/g 3).
3. **Haltung** (paper, tight): her sentence.
4. **Über mich** (sage): Svenja.
5. **Angebot** (paper): what she offers, with prices, then the button.
6. **Sprüche** (tint): the quotes.
7. **Kontakt** (paper): ways to reach her and the appointments card.
8. **Footer** (dark): the sign-off.

The smallest step without reordering: give Sprüche `tone="sage"` (L6).

## First screen checklist (L13)

At 390 × 844 and 1280 × 800, after the intro:

- [ ] "could be yours" once, as the largest text (the header wordmark may hide while the masthead
      is in view)
- [ ] "Svenja"
- [ ] the craft: "Schneiderin" or "Atelier für …"
- [ ] "Tägerwilen"
- [ ] the main button, entirely visible
- [ ] a real photo of her work (once the placeholders are replaced)
- [ ] no empty quarter of the screen (at 1280 the hero text sits at the bottom of its column today)

## When usability and character pull apart

Usability wins on: intro length, the button in the first screen, things that move on their own,
line length, tap targets. Character wins on: typefaces, white space, bleeds, the order inside a
band, the tailoring devices — as long as the rules above hold.
