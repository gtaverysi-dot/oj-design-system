# Project notes

Working knowledge for anyone continuing this project — people and AI agents. It's what isn't obvious from the code: decisions, open questions and tool gotchas. The rules for building UI live in `skills/ojph-design-system/SKILL.md` and `AGENTS.md`; history lives in `CHANGELOG.md`.

Keep this file current: when a decision changes, edit the entry rather than adding a contradicting one.

---

## How to work in this repo

- **Design principles:** every design task, whether new screens, components, tokens, restyling or reviews, uses two skills together:
  - `ojph-design-system` (`skills/ojph-design-system/SKILL.md`);
  - Refactoring UI (`.agents/skills/refactoring-ui/SKILL.md`).

  When they conflict, OJPH brand tokens win: colors, fonts, 12px radius, button heights.
- **Changelog:** after every major update, add a plain-language entry at the top of `CHANGELOG.md`, grouped by area. Uncommitted work goes under **Unreleased**.
- **New UI patterns:** build them locally first (e.g. in `components/prototype`). Then list them in the changelog as candidates for the design system. The owner wants to be told about every new component before it goes into `components/ui`.
- **Commits:** only commit when asked. `oj-design-system.pen` is deliberately left untracked.
- **Two Macs:** run `git pull` before starting and `git push` when stopping.

## Deploying (Vercel)

- Live at https://oj-design-system.vercel.app (Vercel project `oj-design-system`, team averygsis-projects). Production is public.
- GitHub is **not** connected to the Vercel project. Vercel blocked every Git deploy with "commit author doesn't have permission", even after the GitHub login was reconnected. Pushes don't deploy.
- To deploy, copy the project without `.git` and deploy the copy (a CLI deploy from the repo folder also gets blocked):
  `rsync -a --exclude .git --exclude node_modules --exclude .next --exclude '*.pen' --exclude .env.local ./ /tmp/ojds && cd /tmp/ojds && npx vercel --prod --yes`
- **Pricing site:** a second Vercel project, `oj-pricing`, deploys the same code with `--build-env SITE=pricing` (home redirects to `/pricing`). Deploy it the same way from the copy: `npx vercel link --yes --project oj-pricing` then `npx vercel --prod --yes --build-env SITE=pricing`.
- Don't add a `Co-Authored-By` line to commits; on the free plan a second author blocks deploys.

## Assets (`public/assets`)

All images the site serves live in `public/assets/`, one folder per kind:
- `brand/`: the logo (`onlinejobs-logo.svg`, brand blue #003399, exported from Figma "OJ_Logo New Blue").
- `illustrations/`: unDraw SVGs plus the custom `saved-jobs.svg`. Not in the registry (license).
- `pricing/`: images used only by the pricing page.

New images go in a matching subfolder; don't add loose files to `public/`. The old URLs (`/brand/…`, `/illustrations/…`, `/pricing/*.png`) redirect here via `next.config.ts`, so apps that still download from them keep working. `public/r` (registry) and `public/skill` stay where they are: their paths are the install API.

## Brand decisions

These are the owner's spec, and they're final:
- **Colors:**
  - primary #003399, lightest blue #F2F6FD;
  - accent green #5BB346 / #F7FAF5;
  - darkest gray #1A1A1A, divider #EEEEEE.
- **Type:** Figtree for headings (SemiBold) and body. `--font-sans` loads Figtree, and `--font-heading` points at it.
- **Radius:** 12px on CTAs and cards.
- **Buttons:** 56px in page sections, 48px inside containers.
- **Overlays and fields:**
  - modal overlay is 50% black;
  - fields are #F7F7F7 with a 1px black/5% border.
- **Blue scale:** re-derived around #003399: 800 #00297A (hover), 900 #002060 (pressed), 600 #0D45A8 (info).
- **Green scale:** approved, cooler: 500 #5BB346, 600 #4A9A35 (`--highlight`, white text 3.5:1), 700 #397D29 (hover and success text), 800 #2C6120.

- **Expressive palette (Oct 29, 2026):** the owner approved yellow #FFD183 for small illustration accents, and purple #5819BC for charts, category tags and the Premium plan accent. Teal #19B691 from the same proposal was rejected, because it competes with the brand green. Neither color is used for buttons, links or status.

These were proposed by Claude and never explicitly confirmed. Treat them as open if the owner revisits them:
- The green token is named `highlight`; shadcn's `accent` stays as the menu hover surface.
- Status colors.
- Size names: lg 56 / md 48 / sm 40 / xs 32.
- Light theme only.

All tokens live only in `app/globals.css`. The display copy in `components/docs/tokens.ts` is the one exception.

## Illustrations (unDraw)

- unDraw (undraw.co) is the style standard, recolored to #003399. The component is `components/ui/illustration.tsx`. Sizes are sm 96 / md 160 / lg 240px.
- **License:** unDraw allows free use in products without attribution. It forbids redistributing the art "in packs", compiling it to replicate the library, using it for AI training, and automated scraping or downloading. So:
  - Never put unDraw SVGs in the registry (`public/r`). Each app downloads its own into `public/assets/illustrations/<file>.svg`.
  - Download them by hand in a normal browser. Automated downloading was tried once and blocked, which matches the license. Get the owner's OK before downloading files.
- `public/assets/illustrations/saved-jobs.svg` is custom art made with Paper's Quiver in the unDraw style, not an unDraw file. The docs mark it "Custom".

**Figma shaders (OJ v3):**
- The plugin API only applies shaders from your own or subscribed libraries. Figma's built-in shaders (Dither, Fractal noise and others) aren't in `figma.listAvailableShaders()`, so they can only be added by hand in the Figma UI.
- "OJ Chalk Grain" (OnlineJobs team library) is the grain effect on the spot-illustration samples. Put it on the illustration frame. It only textures the key color, which defaults to #003399.
- The shader input can be linear rather than sRGB, so color matching checks both. The input also has a faint near-transparent tint, which the shader clears; otherwise a gray box shows behind the layer.

## Prototype (`/prototype`)

- **Hidden for now:** `/prototype` returns a 404, and the header button is gone, unless `SHOW_PROTOTYPE=true` is set. To see it locally, run `SHOW_PROTOTYPE=true npm run dev`.

- Lives in `components/prototype/*`. `flows.ts` holds the pages, flows, variations and data states. `store.tsx` holds the shared state.
- **Shared state:**
  - One John (employer) ↔ Maria (worker) conversation is shared by both sides: numbered offers, seeds that only append, and an unread count per conversation.
  - `inboxMeta` holds pin, label and archive.
  - `employerNew` separates a brand-new employer from one with history.
  - `freshJobseeker` stashes Maria's data while a new person signs up.
  - Steps can pin `plan` and `jobStatus`.
  - Control-panel moves and in-page "next" buttons are separate. Only panel moves change the plan or the person.
- **Shared helpers:**
  - `inbox.tsx`: one source for the inbox sample conversations, used by the Inbox page and both dashboards.
  - `offer.tsx`: offer card, conversation events and hiring badges.
  - `format.ts`: the one date style.
- **To extend:** add pages to `pages/*` and flows to `flows.ts`.
- **Known limits:**
  - Only Maria's conversation is live; the other inbox rows are sample data.
  - ESLint crashes repo-wide: an `eslint-plugin-react` incompatibility with ESLint 10.

## Job search layouts

- **Paper:** five job-search layouts (A–E) were drawn in Paper on Sep 29, 2026. The owner then iterated on A only:
  - listing cards dropped hours-per-day;
  - they show "Posted on" with an absolute date, never relative times.

  That change is synced to code. Paper B–E, the Paper "Job cards" board and the job-detail "Hours" fact were deliberately left unsynced.
- **Code:** the prototype now has job-search variations A–D as tabs (sidebar filters, filter bar, split view, hero + grid).
- **Recommendation (not yet decided by the owner):** combine B's filter-pill bar with C's split view, and ship B first. C, D and E would need new card variants in `components/ui`.

## Paper (design file "OJ")

- Tokens are synced to code. Component frames are named `OJ_<ComponentName>`.
- **Typography:** every text layer uses the full `type-*` recipe as tokens: `--font-heading` / `--font-sans`, `--text-*`, `--leading-*`, `--tracking-tighter` (h1 and display) or `--tracking-tight` (h2 and h3), and semibold for headings. Never use raw px.
  - Scale: caption 12/16, body-sm 14/20, label 14/20 medium, body 16/24, h6 16/24, h5 18/24, h4 20/28, h3 24/32, h2 32/40, h1 40/48.
- **Gotchas:**
  - **Fonts:** Paper text layers don't inherit font-family from their frame; they fall back to system-ui. Set `fontFamily` on every text element. To check, search for `fontFamily "system-ui*"`: it should return 0 results.
  - **Large writes:** big `write_html` writes (~40KB+) succeed, but the response can be too large to return. Recover node IDs from the saved result file: a JSON array of two text items, where `json.loads(item[1]["text"])["createdNodes"]` gives `{id, name}`.
  - **Screenshots:** one taken in the same step as a write comes back blank. Take it in the next step.
  - **Reuse:** `<x-paper-clone node-id="…" />` deep-copies a node inside `write_html` (headers, cards, pagination). For a top-level frame, add `style="position:relative;left:auto;top:auto;width:auto;align-self:stretch;flex-shrink:0"`.
  - **Flex squeeze:** if only one of two flex siblings has `flex:1`, the text-heavy one crushes the other. Give both `flex:1` and `min-width:0`.
  - **Tinted pages:** `--color-secondary` chips disappear on a `--color-secondary` page. Use `--color-blue-100` there.
  - **Pasting HTML:** shell output truncates around 30KB. Split long generated HTML at `</div>` boundaries and paste it in parts.
