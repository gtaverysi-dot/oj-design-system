# Changelog

A summary of every major update to the OnlineJobsPH design system, docs site, registry and prototype. Newest first.

**How to update:** after each major update, add an entry at the top. Write in plain words: what changed and why it matters. Group the entry by area: Design system, Docs, Prototype, Registry, Design files. Mark design-system API or rule changes clearly, since apps that install from the registry are affected. Work that isn't committed yet goes under **Unreleased**; give it a version heading and date when it's committed.

---

## Unreleased

_Nothing yet._

## Dec 1, 2026 — lists & tables, elevation tokens, EasyPay

### Design system
- **New: DataList** (`data-list.tsx`, `@ojph/data-list`) for the Pinned workers (compact) and Hired workers formats. Row lists that line up in columns on wide screens and stack on phones, never scrolling sideways. Includes `PersonCell` (avatar, name, badge, title, meta; `href` makes the whole row a link) and `IdScoreBadge` (small "72 ID" pill).
- **New: ViewSwitch** (`view-switch.tsx`, `@ojph/view-switch`): the Cards / Compact toggle. Desktop only; phones always get compact rows.
- **Table** is now documented in the main docs (out of the New stuff tab).
- **Changed: Multi-select layout.** On wide fields it stays on one line (chips truncate); before, a full list wrapped onto a second, empty line. On phones (under 24rem wide) the chips wrap and the field grows taller. No API change.
- **Renamed: "Easypay" is now "EasyPay"** everywhere (top-nav Account menu, docs, prototype, pricing site, Paper).
- **Approved: elevation & motion tokens.** Five shadow levels (`shadow-1`…`shadow-5`, soft and navy-tinted) now replace Tailwind's default shadows in every component: tabs, switch and sidebar → 1; dropdown menu, select, multi-select, navigation menu → 2; popover and date picker → 3; toasts → 4; dialog, alert dialog and sheet → 5. Durations (`duration-instant/fast/base/slow`) and easings (`ease-out`, `ease-in-out`, `ease-spring`) are documented. Shadows look a little softer than before; no API change.
- **Changed: neutral badges on tinted surfaces.** Inside `data-surface="tinted"` a `neutral` Badge (label chips like "Follow up") turns white with a light border instead of grey, so it no longer clashes with the light-blue bar.

### Docs
- New "Lists & tables" section: Job posts card grid (search + sort, no status tabs), Pinned workers (Cards/Compact), Hired workers (rows with "Pay with EasyPay"), and a timesheet Table.
- The message view's subject bar is marked as a tinted surface, so its label chip is white.
- New "Elevation & motion" section under Foundations. The New stuff tab is now empty (no count badge).

### Design files
- Paper: Job posts lost its status tabs; Hired workers' row action now reads "Pay with EasyPay".

## Nov 30, 2026 — search field, date picker, multi-select, stepper, file upload

### Design system
- **New: Multi-select** (`multi-select.tsx`, `@ojph/multi-select`), approved from the review tab. Searchable list with purple removable chips, "+N more" after 3, an optional limit (`maxSelected`) and "Add …" for items not in the list (`creatable`). Same field surface and states as `Input`. Once the limit is reached the field shows only the chips (no "5 of 5 chosen" label).
- **New: Stepper** (`stepper.tsx`, `@ojph/stepper`), approved from the review tab. Numbered circles in both layouts: `orientation="horizontal"` (top of a form, turns into "Step 2 of 4" on phones) or `"vertical"` (side panel). The segmented-bar style was dropped.
- **New: File upload** (`file-upload.tsx`, `@ojph/file-upload`), approved from the review tab. Two versions: `dropzone` (dashed area, white icon circle that matches the grey drop area) and `compact` (one outline button). Checks type and size; `FileUploadItem` shows each file's progress, error or image thumbnail.
- All three are in the main docs (Components › Multi-select, File upload, Stepper) and SKILL.md, and are out of the New stuff tab.
- **Changed: Worker profile card** (`@ojph/worker-profile-card`) drops the light-blue header band. The header is now white with a thin divider under it, because the band blended into light-blue (`bg-secondary`) pages and the card's top edge vanished. No API change.
- **New: Search field** (`search-field.tsx`, `@ojph/search-field`). One search box for everything: magnifier, clear button, Escape clears, Enter calls `onSearch`, a `loading` spinner and `size="compact"` (40px). No keyboard shortcut built in. The top navigation's search now uses it.
- **New: Date picker** (`date-picker.tsx` + `calendar.tsx`, `@ojph/date-picker`), approved from the review tab. `DatePicker` for one date, `DateRangePicker` for a range (two months, optional quick presets). Height matches the text fields beside it; the new `standalone` prop makes it 40px on phones and 48px from 48rem up when nothing sits next to it.
- **Changed: Worker profile card** padding goes from 24px to 32px. No API change.
- Leftover `#F5F9FA` mentions in comments and docs text now say `#F2F6FD` (the token values were already right).

### Docs
- **Search in the docs header.** Press ⌘K (Ctrl+K) or click the box, type, and jump to any component or section with the arrow keys and Enter. On phones it's a search icon that opens a dialog. New "Search field" and "Date picker" sections under Components. The date picker left the New stuff tab (now 2 items).

### Design files
- Paper employer pages: page headings are now H2 with no subtext. Worker cards rebuilt with 32px padding. New screens: Pinned workers · Compact (table-style rows with a Cards/Compact switch), plus a mobile screen that always uses the compact rows (no switch on phones) and a mobile worker card for reference. Empty-state second actions changed from ghost to secondary buttons.
- **New rule: second action is a secondary button.** Ghost only when the page already has a secondary button. In SKILL.md (Button) and `docs/design-judgement.md` (#10).
- Paper page "Employer · Job posts, pinned, hired": Job posts, Pinned workers and Hired workers screens, each with an empty state, plus the worker-card options board (C chosen). Paper's light-blue tokens synced to `#F2F6FD`.
- **New color rule: nested fills stay in one color family.** A fill on a grey or tinted surface is white or the same hue a step deeper; never a light tint of another hue at the same lightness. In the Color docs, SKILL.md and `docs/design-judgement.md` (#9).

### New stuff (in review at /new, local only — not on the live site)
- **New "New stuff" tab** next to "Design system" in the docs header. It holds the additions still in review with live design controls, a notes box and a "Copy as prompt" button per section (plus "Copy all feedback"), so feedback can be pasted straight to Claude.
- **Table** (`table.tsx`): 40/48/56px row heights, plain or tinted header, zebra rows, sticky header, `numeric` cells (right-aligned, tabular figures), footer totals.
- **Date picker** (`date-picker.tsx`, `calendar.tsx`): single date and range, field-styled trigger, 1–2 months, Sunday/Monday week start, quick presets, clear button. Adds the `react-day-picker` dependency.
- **Elevation & motion tokens** (`globals.css`): `shadow-1`…`shadow-5` (navy-tinted, two-part; softened to half strength per owner feedback) and `--duration-instant/fast/base/slow`. Existing components don't use them yet.

## Nov 30, 2026 — assets folder, SVG logo in the docs header

### Design system
- **New `public/assets/` folder.** The logo, illustrations and pricing images moved to `public/assets/brand`, `public/assets/illustrations` and `public/assets/pricing`. Old URLs redirect, so nothing breaks. ⚠️ API: `SiteHeader`'s default `logoSrc` is now `/assets/brand/onlinejobs-logo.png`, and the docs tell apps to save illustrations in `public/assets/illustrations/`. Apps that copied the logo to `public/brand/` should move it, or pass `logoSrc`.
- **Logo is now an SVG** (`public/assets/brand/onlinejobs-logo.svg`, the owner's file from Figma, cropped to its edges). It replaces the PNG. `SiteHeader` shows it at 176×40. ⚠️ API: apps need to download the `.svg` and drop the old `.png`.

### Docs
- The docs header shows the real logo instead of the "OJ" square, with a "Design System" label next to it on wide screens.

## Nov 30, 2026 — logo in brand blue

### Design system
- **Logo now in brand blue (#003399).** `public/brand/onlinejobs-logo.png` is replaced with the new logo from Figma, which was the old navy-teal #02446E. `SiteHeader` shows it at 163×40, down from 173×40. Apps that copied the old file should download it again.

### Design files
- **Site header components in Figma use the new blue logo**, in all 8 variants. Every screen built from them updated too.

### Docs
- Fixed the docs page scrolling sideways on phones (Tabs and Tooltip examples), and the header's Install button now hides on phones.

### Docs
- **Code snippets are hidden by default.** Each example has a small code icon under it; click it to show or hide the snippet (copy button inside). The For AI setup commands stay visible.

### Design system
- **Illustration:** the custom `no-messages.svg` was tried and removed. Empty inboxes use unDraw's Empty Mailbox again.
- All-caps labels on the pricing page use 2.5% letter spacing.

### Docs
- The Illustration section (sizes, empty-state example and recommended list) uses the new art, listed as "Custom".
- New `docs/design-judgement.md`: reusable Refactoring UI review calls, with notes on which ones the owner kept or rejected.

### Pages
- Pricing: the "10-15 hrs" stat is now H1 size (40px), and the featured testimonial runs full width above a 2×2 grid, 1080px wide. The hero links, guarantee box and both FAQ buttons stay as they were.

### Prototype
- Both inbox empty states (employer and worker) use the new illustration.

### Design files
- Paper "OJ": a new artboard with 3 "No messages yet" variations (B chosen), and the Illustration page's empty-state example updated. Figma "OJ v3": an annotated "Refactoring UI fixes" copy of the pricing page.
- Figma "OJ v3", Timeproof page: a redesign of Timeproof on the design system. 11 screens (7 employer, 4 worker), a set of reusable components (button, icon button, tab, stat, search field, period navigator, calendar day cell, screenshot card, worker row, timesheet row, 16 new icons) and a notes panel with the decisions and open assumptions. Not built in code yet.
- Timeproof (Figma): workers can now start and stop tracking on the web. 4 new worker screens (Tracker ready, Tracker running, History, Screenshot history), Tracker / Calendar / History / Screenshots tabs, and new components: Tracker, Status pill, Session row, plus play, stop and history icons.

---

## Nov 14, 2026: blue-50 matches the brand blue

### Design system
- **Token value change:** `blue-50` is now **#F2F6FD** (was #F5F9FA). The old value leaned grey-teal; the new one is a pale tint of #003399's own hue.
- Follows through to `secondary` (soft buttons, tinted sections and cards), `info-subtle` and `sidebar-accent`. Apps get it by re-installing `@ojph/ojph-theme`.
- **New:** muted text inside `data-surface="tinted"` turns blue-grey (`--muted-foreground-tinted`, #525F7A, 6:1 on blue-50) instead of neutral #6B6B6B, so grey text no longer looks dirty on blue tints. `data-surface="default"` resets it.

### Pages
- Pricing testimonials rebuilt from Figma "Testimonials A2": a featured result card in brand blue plus a 2×2 grid with result headlines, five quotes, equal card heights, names at the bottom. Replaces the three-photo carousel.
- FAQ answers and the tinted pricing sections use the new blue-grey muted text.

### Design files
- OJ v3 Figma: `Primitives/blue/50` updated; `secondary/secondary`, `info/info-subtle` and `sidebar/sidebar-accent` alias it.

## Nov 10, 2026: pricing page drafts

### Pages
- New `/pricing` (single payment) and `/pricing/subscription`, built from the Figma "OJ v3" Pricing 7.0 designs with OJPH components: SiteHeader, Button, Tooltip, Collapsible FAQ and a Carousel of reviews.
- Shared copy lives in `components/pricing/content.ts`. FAQ answers and info-tooltip text are draft copy; Figma only has the questions.
- Its own Vercel link: the `oj-pricing` project deploys the same code with `SITE=pricing`, so the home page opens the pricing page.
- A demo switcher flips between the one-time payment and subscription versions. Plan card sections line up across cards (CSS subgrid).
- Each plan card's colored header collapses into a slim strip (plan, price, button) that sticks to the top while you scroll that card's features, and leaves when the card ends.
- Candidate for the design system: the plan card (`PlanCard` in `components/pricing/pricing-page.tsx`).

## Nov 9, 2026: live on Vercel

### Docs and registry
- The docs site is live at https://oj-design-system.vercel.app (Vercel project `oj-design-system`, connected to the GitHub repo, so pushes to `main` redeploy).
- The registry was rebuilt for that address. Apps add `"@ojph": "https://oj-design-system.vercel.app/r/{name}.json"` to `components.json`; SKILL.md now shows the real URL.
- The skill file is also served at `/skill/ojph-design-system/SKILL.md` (copied by `registry:build`). The GitHub repo is private, so this lets teammates download it without repo access.
- The docs "Use it in a project" section now uses the live URL and has copy-paste commands for the skill and logo, plus an "After installing" checklist (providers, logo, illustrations, how updates overwrite local edits). README and SKILL.md match.

## Nov 9, 2026: button press animation, inbox label contrast, hidden prototype, OJ v3 Figma work

### Design files (Paper, file "OJ")

- New "Pricing cards · Redesign" artboard. It follows the owner's colored-tab layout (plan name on a colored band, white body on top), with the existing pricing content unchanged.
- Premium is the featured plan:
  - its purple band wraps the whole card;
  - the band is taller and carries a "Most popular!" sticker;
  - it has a soft purple shadow, purple checkmarks, and the only solid Upgrade button.
- Pro gets the soft green Upgrade button, and Free an outline Register button.
- Variation "Pricing cards · Logged in, on Free":
  - the heading is "Upgrade your plan";
  - Free's Register button becomes a grey, non-clickable "✓ Current plan";
  - the "No credit card required." note is removed.
- Two-plan pricing (Free + $99 Pro), three variations:
  - "A — Side by side": the three-card design with the middle column removed and the cards made wider;
  - "B — Pro leads": a narrow Free card next to a wide Pro card, with the price and Upgrade button at the top and the checklist in two columns;
  - "C — Stacked": a full-width Pro card with a smaller Free card underneath, both in two columns.
- What all three share:
  - each plan has a "Best for…" line, a headline and a description;
  - Free keeps its old checklist, now with 1 job post;
  - Pro uses the old Premium checklist, adjusted for a one-time payment: 1 job post (was "up to 10 per month") and 30 days to contact workers (was "500 workers / month");
  - checkmarks on both plans use the design system's highlight green;
  - Pro is the featured plan, and there's no Monthly/Annually toggle.
- "A2 — CTA above inclusions": variation A with the button moved up under the price, so it shows before the checklist. "No credit card required." sits under Register, and "Cancel Anytime Easily" sits under Upgrade.
- "Pricing · Single Payment" and "Pricing - Subscription" (the owner's reworked A2):
  - both share the owner's new copy ("Find, Match, Hire", "Select Plan", Free's "gauge interest" wording, "Communicate & Interview" and "Hire Workers" rows);
  - the billing terms sit beside the price: "one-time payment" or "per month", under "USD";
  - Single Payment: 1 job post, 30 days to contact workers, 60-day money back guarantee;
  - Subscription: up to 10 job posts per month, contact 500 workers / month, cancel anytime.
- Both card sets were copied into the OnlineJobs V2 Figma file (Employer page) as two copies of "Pricing 7.0" ("· Single Payment" and "· Subscription"), replacing the old three-column cards. The sections below were moved down 141px to fit.
- The `premium` color tokens are synced to Paper.
- New Figma file "OJ v3" holds every token from `app/globals.css` as Figma variables, plus 12 text styles:
  - Primitives: 68, hidden from pickers.
  - Color: 66 semantic tokens, each linked to a primitive.
  - Layout: spacing, control heights and radius.
  - Typography: Desktop and Mobile modes.
  - Text styles: Display, H1–H6, Body LG/Body/Body SM, Label and Caption, all Figtree, with size and line height linked to the Typography variables.
- OJ v3 pricing pages (Single Payment and Subscription) restyled:
  - the new employer site header is a "Site header" component, built to match `site-header.tsx` with Pricing active;
  - all page text now uses the OJ text styles (Figtree in place of Roboto Flex, Open Sans and Inter);
  - colors are linked to the Color variables;
  - buttons use the 12px radius.
- OJ v3 has a new "Header components" page, matching `site-header.tsx`. Everything is linked to the Color variables and text styles, and the icons are Lucide vectors.
  - Site header: Public, Employer Pro, Employer Premium and Jobseeker, each at Desktop (1440) and Mobile (375). Mobile shows the menu button with the unread dot.
  - Header / Nav link: Default or Active, with Label, Count and Chevron properties. Active is primary semibold text with a 2px primary underline the width of the label and no fill, so it doesn't look like the "Post a job" / "Find jobs" buttons.
  - Account menu: Employer Pro, Employer Premium and Jobseeker.
  - "How it works" dropdown.
  - Mobile menu sheet, one per audience.
  - The headers on both pricing pages now use the Employer Pro desktop variant with Pricing active. The old one-off header component was removed.
- OJ v3 has a new "Icons" page with 24 Lucide icon components (`icon/check`, `icon/x`, `icon/info`, `icon/chevron-down`, `icon/chevron-right` and every icon the header uses). Each is drawn on a 24px grid with a 2px stroke, and the stroke color can be changed per use. Every hand-drawn icon in the file is now an instance of these:
  - the pricing card checks and crosses, info icons, FAQ chevrons and the "Learn more" arrow;
  - all icons in the header components.
- OJ v3 pricing, Single Payment page: copy that talked about cancelling a subscription now describes the one-time payment ("Pay once, no renewals.", "Will I be charged again?", "YOUR ONE-TIME PAYMENT"). The PRO plan is renamed PREMIUM on both pricing pages. Code still says "Pro".
- OJ v3 "Icons" page has a "Spot illustrations · samples" frame. It holds 5 exploratory OnlineJobs scenes in a chalky line-art style: Post a job, Find talent, Smart Shortlist, EasyPay and Timeproof. They use ink outlines and flat #003399, with colors linked to the Primitives. This is not adopted; unDraw is still the illustration standard.
  - The grain is a new Figma shader, "OJ Chalk Grain" (an effect in the OnlineJobs team library). It turns the edges of one key color into stipple: dust on the shaded side, small worn specks on the lit side. It has controls for color, spread, grain size, dust, wear, speckle, direction and seed.
- Code: the selected header link in `site-header.tsx` is now primary semibold text with a 2px underline the width of the label (not the count badge or padding) and no fill, on desktop and in the mobile sheet, matching Figma.
- Not in code yet (other Figma items above).

## Oct 29, 2026: expressive palette (yellow + purple)

Two extra color scales add warmth and help tell data apart. They are deliberately kept out of the product UI.

### Docs

- The prototype is hidden. `/prototype` returns a 404 and the header "Prototype" button is gone, unless `SHOW_PROTOTYPE=true` is set. Its code is unchanged.

### Design system

- **Button press animation (API change: Button is now a client component):** "press and spring back" replaces the old `:active` scale. Small pointer and keyboard handlers set a `data-pressed` attribute, and CSS transitions animate it. There's no animation library; Motion was tried and dropped as unnecessary weight.
  - Press: the button sinks to 0.97 in 100ms with a fast ease-out.
  - Release: it springs back in 380ms with a light overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
  - It works with the mouse, touch and Enter/Space. It releases on pointer up, leave, cancel and blur, so it never sticks. A second tap during the bounce works, and the click is never delayed.
  - Touch gets a light haptic where the browser supports it.
  - With reduced motion on, a 100ms fade to 70% opacity replaces the scale.
  - `link` and disabled buttons don't animate.
- **MessageRow:** neutral label chips ("Follow up") are now one shade darker than the row in every state, so they no longer disappear on unread, hover or selected rows. The text is gray-700.
  - Read row: gray-200, gray-300 on hover.
  - Unread row: blue-100, blue-200 on hover.
  - Selected row: blue-200.
- **New scales:**
  - `yellow-50…900` (brand swatch `yellow-300` #FFD183, dark text only);
  - `purple-50…900` (brand swatch `purple-600` #5819BC, white text 9.2:1).

  Both are in `app/globals.css`, and the registry theme is updated.
- **Premium accent:** new `premium`, `premium-subtle`, `premium-subtle-foreground` and `premium-border` tokens. The Premium plan badge is now purple instead of green, in `SiteHeader`'s Account menu, the employer sidebar and the prototype.
- **`Badge` variants:**
  - `premium` (solid purple, Premium plan only);
  - `tag` (soft purple, for category tags such as skills, job categories and labels).
- **Charts:** the series colors are now dark blue, dark purple, light blue, light purple and gray, so they differ in lightness as well as hue.
- **Illustrations:** yellow may be used on one or two small details, about 10% of the art at most. `saved-jobs.svg` now has a yellow briefcase clasp as the example.
- **Rules** (`SKILL.md`):
  - Purple is for charts, tags and Premium only. Never buttons, links, focus rings or alerts.
  - Yellow is for illustration details and warm marketing backgrounds only. Never status (that's amber), buttons or text.
  - Green stays the only accent in product UI, and no other new hues (e.g. teal) are introduced.

### Docs

- New "Expressive palette" part of Foundations › Color: both scales with their roles and contrast, an "In use" row (illustration accent, tags and Premium, a sample chart), and do/don't rules.
- The Premium plan and the purple chart tokens are added to the semantic token table.

### Decided, not adopted

- Teal #19B691 from the proposed palette was dropped. It competes with the brand green and fails contrast with white text (2.6:1).

## Oct 27, 2026: project notes and GitHub

- The repo is on GitHub: [averygsi/oj-design-system](https://github.com/averygsi/oj-design-system). The prototype work is merged into `main`.
- New `docs/notes.md` holds the working knowledge, so it travels with the repo: brand decisions (final vs. still open), the unDraw license rules, prototype architecture, job-search layout status and Paper gotchas. `AGENTS.md` points to it.

## Oct 27, 2026: clickable prototype, messaging, hiring and edge cases (`8bca4bf`)

*Work from Oct 3 – Oct 27, 2026*

### Prototype (new): `/prototype`

A clickable version of the OJPH user journeys, built only from design-system components. Open it from the docs header ("Prototype").

**Control panel**

- Shows which flow and step you're on, the numbered steps and Back/Next. `[` and `]` also step through.
- Layout variations show as tabs, and data states (empty, filled and so on) as a second set of tabs.
- An employer plan switch (Free / Pro / Premium) and Reset.
- Collapses to a pill on smaller screens.
- Every screen has a shareable URL (`?flow=…&step=…&plan=…&v=…&s=…`).

**Journeys and flows (17 flows, 31 pages)**

| Journey | Flows |
|---|---|
| Get started | Sign up as a jobseeker (with email verification), sign up as an employer, log in |
| Employer | Post a job free (approval), post a job by upgrading, review applications, make an offer and hire, find talent on a Free account |
| Jobseeker | Find a job and apply, save jobs |
| Messages | One conversation seen from both sides; jobseeker inbox; employer inbox |
| Edge cases | Account and sign-in, employer edge cases, jobseeker edge cases, error and offline pages |

**Layout variations** (the options we brainstormed together):

| Page | Options |
|---|---|
| Applications | A rich list · B split view · C comparison table |
| Worker profile | A summary sidebar · B header and tabs · C job match |
| Job search | A sidebar filters · B filter bar · C split view · D hero and grid |
| Employer dashboard | A overview · B action center (to-do list and hiring pipeline) |

**Messaging, both sides**

- One shared conversation between John (employer) and Maria (worker): what one side sends shows up on the other.
- The jobseeker gets a Messages page and conversation view.
- The jobseeker header gets a Messages link with an unread count.
- Unread counts agree everywhere: sidebar, header, dashboards, inbox folders. They count conversations, not messages.
- Pin, label and archive stay in sync between the inbox and the conversation.
- Conversations open at the first unread message (with a "New" divider) and follow your own new messages.
- Safety:
  - A scam-warning conversation with flagged phrases, Report and Block.
  - "Real employers never ask you for money" reminders.
  - A closed-job conversation that's read-only.

**Hiring**

- "Make an offer" is the main hire action. The form shows the worker's asking pay and the "OnlineJobs.ph takes no cut" note.
- The worker can accept, decline with a note, or ask about the offer. The employer can withdraw and send a new offer.
- Offers are numbered, and only the newest one can be accepted.
- After an offer is accepted:
  - an offer-accepted page with next steps (Easypay, Timeproof, review after 30 days);
  - a new Hired workers page;
  - an option to close the job post.

**Employer dashboard**

- Covers six states: first visit, in review, just live, active, hired, needs changes.
- Reads live data: job stats, unread conversations, offer status and the team.

**Edge cases**

- **Account:**
  - forgot password: ask for a link, link sent, new password, link expired;
  - email verification;
  - session expired;
  - password updated.
- **Employer:**
  - a job post sent back for changes, then fix and resubmit;
  - the post limit (Free 1, Pro 3);
  - a card declined at checkout;
  - an offer declined or withdrawn.
- **Jobseeker:**
  - out of apply points (12 a month);
  - profile incomplete;
  - job closed.
- **Free plan:** worker names, initials and contact details are always hidden. A hired worker stays named.
- **New accounts:** a brand-new jobseeker or employer starts with nothing — no applications, no messages, a full 12 points.

**Consistency rules across the prototype**

- One date style:
  - threads: "Today, 8:40 AM";
  - lists: "8:40 AM", "Yesterday", "Sep 27";
  - absolute dates: "Sep 25, 2026".
- Inbox sample conversations come from one source, shared by the Inbox page and both dashboards.
- Upgrade buttons are always the green `highlight` variant.
- There's one solid primary button per view.

**Quality**

- Built, then put through three rounds of code and UX audits at extra-high effort, with fixes at medium effort after each round.
- Final scores before the last fix pass: UX 8.8 / 10, code 7.5 / 10. All the items the UX auditor listed for reaching 9 were then fixed.
- A smoke test of 198 checks (every step at 1440px and 375px) passed: no errors, no horizontal overflow, one h1 per page.

### Design system: changes to existing components

| Component | Change |
|---|---|
| `SiteHeader` | Employer bar: "Search for talent" replaces Education and Timeproof. Jobseeker bar gets a Messages link with a count. Account menu items renamed to "My applications" and "Saved jobs". Red unread dot on the mobile menu button. The menu sheet focuses its first link, not search. |
| `Tabs` | New `outline` variant for blue-50 surfaces. |
| `Alert` | `AlertAction` styles any button or link button inside it, including one wrapped in a Radix trigger. Green `highlight` upgrade buttons stay green. Disabled buttons fade. |
| `MessageScroller` | Each message renders fully until it settles, so conversations open at the right message even when messages arrive later. |
| Toast (`sonner`) | Action and cancel buttons are styled in OJPH colors, matching the toast's tone. |
| `Progress` | Passes its value to screen readers. |
| `Sheet` | Overlay uses the `bg-overlay` token (same as Dialog); the title uses the type scale. |
| `JobListingCard` | On narrow cards the employer name and the posted date stack, so a "·" is never left at a line end. |

`skills/ojph-design-system/SKILL.md` documents each of these rules. The registry (`public/r/*`) is rebuilt.

### Docs

- New "Saved jobs" illustration (custom, generated in Paper's Quiver, in the unDraw style), marked "Custom" in the Illustration docs.
- The toast demos show actions.
- Docs screens gained optional props so the prototype can reuse them (controlled threads, offer actions, hidden names, date formatters and more). The docs look the same with no props passed.
- Copy fixes: "Find talent", "$6.25/hr ($1,100/mo)".

### New patterns, candidates for the design system

Built locally in the prototype. Review them before promoting.

- **Ready to promote:**
  - offer card, plus the collapsed "earlier offer" line;
  - conversation event line and "New" divider;
  - locked composer;
  - conversation job bar;
  - hidden-name avatar;
  - scam warning with flagged text and Report;
  - plan card;
  - password checklist;
  - resend-countdown button;
  - next-steps list;
  - hired-worker card;
  - "96% match" badge.
- **Revise first:**
  - to-do list;
  - hiring pipeline;
  - "In review / Needs changes / Closed" statuses on `JobPostCard`;
  - stat tile;
  - the duplicated safety-tips dialog and next-steps list.

### Design files (Paper, file "OJ")

- Tokens synced to code.
- These frames were updated to the new values: buttons, text fields, colors, typography and spacing.
- 20 `OJ_` component frames added.
- Fixes:
  - the Feedback alert cards;
  - the top nav (Pro/Premium: "Search for talent" replaces Education and Timeproof; Messages no longer highlighted);
  - the AI % match on applications;
  - tabs.

### Known limits

- Only Maria's conversation is live; other inbox rows are sample data.
- ESLint crashes repo-wide: an `eslint-plugin-react` incompatibility with ESLint 10.
- The docs home page overflows sideways at 375px. This predates this work.

---

## Oct 2, 2026: job type colors, sliding tabs, alert-matched CTAs (`efdf5da`)

- `JobTypeBadge`: distinct colors for Full-time, Part-time and Gig.
- Tabs: the active indicator slides with a soft overshoot (new `--ease-spring` token). New outline variant.
- Alert: the action button takes the alert's own color.
- Upgrade banner: blurred background circle.

## Oct 2, 2026: Figtree type, color-matched focus rings (`0d41820`)

- Figtree replaces Roboto Flex and Inter for headings and body. The type scale is unchanged.
- The `highlight` buttons get a green focus ring.

## Oct 2, 2026: illustration standard (`d3cb4af`)

- New `Illustration` component (sm 96 / md 160 / lg 240px).
- unDraw is the style standard, with accent #003399. 17 SVGs ship for the docs only, because the license bars them from the registry.
- `highlight-subtle` button uses green-50.

## Oct 2, 2026: royal blue primary, cooler green, inverse button (`7cc058e`)

- Primary is #003399, and the blue scale was re-derived around it.
- The green scale is cooler.
- New `inverse` button for brand-blue surfaces.

## Sep 29, 2026: site header, job cards, job post status (`1c168c7`)

- Official logo on every header.
- Employer and jobseeker menus refined.
- Job listing cards show absolute "Posted on" dates.
- Job post status "closed" renamed to "archived".

## Sep 24, 2026: OnlineJobsPH design system, docs site and registry (`9435582`)

- Tokens: brand scales, semantic colors, type utilities, 12px radius, field and motion tokens.
- shadcn components restyled.
- New OJPH components: `SiteHeader`, `WorkerProfileCard`, `JobPostCard`, `JobListingCard`, `MessageRow`, `MessageComposer`, apply-points components, `Rating`, `DetailList`, `UpgradeBanner`.
- Docs site with usage screens.
- shadcn registry (`npx shadcn add @ojph/…`).
- AI guidance: `SKILL.md`, `AGENTS.md`.

## Sep 23, 2026: initial commit (`3442de7`)
