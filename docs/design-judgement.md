# Design judgement calls

Reusable decisions from design reviews, based on Refactoring UI. They aren't tied to
OJPH, so use them on any project. Each one gives the rule, how to spot the problem, and
the fix that worked. The example is the OJPH pricing page review (Nov 2026).

---

## 1. Nothing in the page body should outshout the page headline

- **Spot it:** a stat, price or number inside a card is set in a larger size than the H1.
- **Fix:** bring it down to H1 size or smaller. Make it stand out with weight and color,
  not size.
- **Example:** the "10-15 hrs" stat in a testimonial card was 56px, while the hero
  headline was 48px. It's now 40px (H1).

## 2. Empty space inside a card is a layout bug, not breathing room

- **Spot it:** a card is stretched to match its neighbours (row-span, equal heights) and
  ends up with a large empty block that isn't spacing between groups.
- **Fix:** change the layout so the card's shape fits its content. Don't fill the gap
  with padding or a bigger font.
- **Example:** a tall featured card spanning two grid rows left about 200px of empty
  blue. Turning it into a full-width card on top (result on the left, quote and name on
  the right) with a 2×2 grid below removed the gap. The grid cards still have equal heights.

## 3. One lead per block: one heading, quieter support, one link

> **Not applied on OJPH pricing (Nov 18, 2026):** the owner kept the original guarantee
> box. Suggest this, but treat brand or marketing copy blocks as the owner's call.

- **Spot it:** several lines in a box are all big, bold, uppercase or linked, so nothing
  leads.
- **Fix:** keep one heading. Put supporting lines in the body size with secondary (grey)
  color. Write in sentence case, not all caps, and keep a single call to action.
- **Example:** a guarantee box had two heading lines, an all-caps line, an all-caps link
  and another link. Now it has an H3, the promise in large grey body text, the details
  in grey body text, and one link.

## 4. Few links in a hero paragraph

> **Not applied on OJPH pricing (Nov 18, 2026):** the owner kept all three hero links.
> Suggest it, but don't change marketing copy or links without approval.

- **Spot it:** three or more underlined links in a two-line intro.
- **Fix:** keep the most useful link at most. Keep emphasis with bold text instead of
  links.
- **Example:** three links became one ("we'll give your money back"). "Pay once, no
  renewals." stays bold without an underline.

## 5. All-caps text gets letter spacing

- **Spot it:** uppercase labels such as eyebrows, group labels or plan names at default
  tracking.
- **Fix:** add **0.025em (2.5%)** of letter spacing to every all-caps label (the owner's
  preferred value). Use the same value everywhere, including small eyebrows.

## 6. Don't repeat the same action within one scroll

> **Not applied on OJPH pricing (Nov 18, 2026):** the owner kept both FAQ buttons.
> Suggest it, but ask before removing a CTA.

- **Spot it:** two buttons going to the same place ("More FAQs" / "More Great FAQs"), or
  a button next to cards that already link out.
- **Fix:** keep the one in the most relevant section and remove the rest.

## 7. Keep section widths on a few set values

- **Spot it:** content widths that jump between sections (for example 700, 920, 960, 1200).
- **Fix:** bring outliers toward the page's main widths. Wide grids shouldn't stick far
  past the rest of the page.
- **Example:** testimonials went from 1200px to 1080px, closer to the plans (920px) and
  logos (960px).

## 8. Fix assets at the source

- **Spot it:** an image with a baked-in off-white background shows as a box on white.
  `mix-blend-multiply` doesn't remove off-white.
- **Fix:** re-export the image with a transparent background. Flag it instead of hiding
  it with CSS.

## 9. Nested fills stay in one color family

- **Spot it:** a small tinted shape (icon circle, chip, badge) sits on a light surface of a
  different hue at almost the same lightness, e.g. a #F2F6FD blue circle on the #F7F7F7 grey
  drop area of File upload. It reads as an off color, not as contrast.
- **Fix:** match the parent's family. On grey use white (plus a hairline border) or a darker
  grey; on light blue use white or a deeper blue. Tints are only free on white.
- **Owner's call (Nov 30, 2026):** asked for this as a standing color rule after the File
  upload icon clash.

---

## 10. Second action is a secondary button; ghost only after that

- **Spot it:** a primary button with a ghost or text-only button next to it, e.g. "Post a job"
  + a ghost "See how it works" in an empty state. The ghost reads as a loose link, not a choice.
- **Fix:** the second action is `variant="secondary"` (light-blue fill, blue text). Use
  `ghost` only when the page already has a secondary button, for a third, quieter action.
- **Owner's call (Nov 30, 2026):** asked for this on the employer empty states and for every
  screen from now on.

---

## How these reviews were run

1. Load Refactoring UI (`SKILL.md` and `references/diagnose.md`) at the start. Don't work
   from memory.
2. Measure before judging: check line length in characters, font sizes against the H1,
   and section widths. In this review, one assumed problem (line length) turned out to be
   fine once measured.
3. Fix in Figma first, on a **copy** of the page. Annotate every changed layer and add a
   numbered notes panel next to it.
4. Mark which fixes change copy or approved layouts, and ask before shipping those to code.
   Copy changes were rejected here, while layout, size and spacing fixes were kept.
