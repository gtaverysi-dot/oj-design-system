# Changelog

A summary of every major update to the OnlineJobsPH design system, docs site, registry and prototype. Newest first.

**How to update:** after each major update, add an entry at the top. Write in plain words: what changed and why it matters. Group the entry by area: Design system, Docs, Prototype, Registry, Design files. Mark design-system API or rule changes clearly, since apps that install from the registry are affected. Work that isn't committed yet goes under **Unreleased**; give it a version heading and date when it's committed.

---

## Oct 29, 2026: expressive palette (yellow + purple)

Two extra color scales add warmth and help tell data apart. They are deliberately kept out of the product UI.

### Design system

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
