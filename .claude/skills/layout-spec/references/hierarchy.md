# Hierarchy: order and first screen

What the home page has to do, in which order, and the principles behind it. Sources: NN/g,
"Homepage Design: 5 Fundamental Principles" (Huei-Hsin Wang, 2024), and Tilda Education, "10
Principles Of Good Web Design" (links in [sources.md](sources.md)). The numbers below (NN/g 2.2)
are the article's own guideline numbers.

## NN/g: five homepage principles, applied

**1. Ensure easy access to the homepage.**

- 1.1 Every page links home, through the logo and an explicit link. Here: the header wordmark on
  every page; the header links on Impressum and Datenschutz lead back to the sections of `/`.
- 1.3 The homepage looks different from the other pages: the legal pages are plain text pages.

**2. Communicate who you are and what you do.**

- 2.1 Logo prominent and top left: the header wordmark, and the h1 under it.
- 2.2 A tagline that says what the site does, without guessing; no empty "welcome". "could be
  yours · Atelier" is a brand, not an answer, so the first screen needs Svenja, her craft and
  Tägerwilen (L13). "Hallo, ich bin Svenja." belongs in Über mich, not in the hero.
- 2.3 What makes her different: handmade one-offs, alterations from CHF 20, a free first talk —
  the facts under the hero button.
- 2.4 Images that show the real thing: photos of her work and atelier, no stock pictures, no
  decoration without information.

**3. Reveal content through examples.**

- 3.1 The most important content above the fold, ranked; and a layout that invites scrolling —
  no false floor where a full-height hero looks like the whole page. Let the next band peek in.
- 3.2 Specific examples, not categories: real pieces in the photo wall, real prices in Angebot.
  Show the work early (the recommended order below).

**4. Prompt actions and navigations.**

- 4.1 Labels with scent: "Termin vereinbaren", "Angebot ansehen" — never "Mehr erfahren".
- 4.2 One top task, visually first: booking an appointment (L14). "If everything is emphasised,
  nothing stands out."
- 4.3 Navigation easy to find: four header links from `md`, the menu button below.

**5. Keep homepages simple.**

- 5.1 Standard patterns first: logo top left, navigation at the top, normal scrolling. The
  character lives in composition, type and details, not in how the site works.
- 5.2 Minimal motion; anything that moves on its own needs a way to pause it (WCAG 2.2.2) — the
  Sprüche (L16).
- 5.3 Content at once; don't animate the logo, tagline or headline so that they arrive late.
- 5.4 No splash screens. A logo intro that covers the page is one; keep it short, let clicks
  through and play it once per visit (L16).

Set aside for this site: an explicit "Home" link on the home page itself, a predictable domain
(1.2, already `couldbeyours.ch`), audience paths and category menus (one audience), news and dated
items (the photo wall shows what is new), search (four sections are the whole structure). Revisit
when the shop comes.

## Tilda: ten principles, applied

| Principle             | Tilda's rule                                                                          | For this site                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Proximity             | Close things look connected; inner ≤ outer spacing                                    | A heading sits closer to its text than to the block above; gaps inside a band < its padding (L4, L5).          |
| Fitts's law           | Bigger and closer targets are easier to hit                                           | 44px targets, `.tap`, whole contact rows as links, button with text and arrow (L17).                           |
| Emphasis              | Every screen needs one standout element                                               | One filled button per screen, one italic word per heading (L14).                                               |
| White space           | Room around objects focuses attention                                                 | Generous band padding (L4) — calm, not empty: no blank quarter in the first screen (L13).                      |
| Colour palette        | One main colour, one accent, used consistently                                        | The flyer's: paper and ink, sage as accent. Sage `#8e9b8d` for lines only, never text.                         |
| Basic layout elements | Dot (accent), line (guide), rectangle (block)                                         | Dots: button, hearts — rationed (L18). Lines: seams, rules, the grain line. Rectangles: bands, cards, photos.  |
| Consistency           | Reuse the rules; 56/54/52px headings = no system                                      | Type roles (L8), one container, one gutter, fixed distances (L1–L5). Breaks only as listed exceptions.         |
| Modularity            | Align rectangles to a grid                                                            | 12 columns from `lg`, left edges at columns 1, 6, 7 or 8 (L3).                                                 |
| Anchor objects        | Key objects in a module's corners or visual centre                                    | Hero text in its column's bottom-left corner (fine, but it leaves the top left empty, L13); statement centred. |
| Z- and F-pattern      | Z for few elements and a call to action; F for text; mirror sections against monotony | Hero reads as a Z (wordmark → photo → text → button); Angebot and Kontakt as an F; splits alternate sides.     |

## Order of the home page

Current: Intro · Hero · Haltung · Über mich · Angebot · Sprüche · Impressionen · Kontakt · footer.

Her work appears about four screens down at 1280 and seven on a phone, and Sprüche and
Impressionen share a tint. Recommended (not applied yet):

1. **Hero** (paper): who, what, where, the button, a photo of her work.
2. **Impressionen** (tint): the work, early (NN/g 3.2).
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
- [ ] the start of the next band peeks in at the bottom (no false floor, NN/g 3.1)
- [ ] no empty quarter of the screen (at 1280 the hero text sits at the bottom of its column today)

## When usability and character pull apart

Usability wins on: intro length, the button in the first screen, things that move on their own,
line length, tap targets, and the standard patterns of NN/g 5.1 (logo top left, navigation at the
top, normal scrolling). Character wins on: typefaces, white space, bleeds, the order inside a
band, the tailoring devices — as long as the rules hold.
